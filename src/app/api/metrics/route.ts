import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

interface GlobalMetrics {
  totalPRDsGenerated: number;
  totalUsers: number;
  sizeBreakdown: {
    small: number;
    medium: number;
    large: number;
  };
  lastUpdated: string;
  dailyStats: {
    [date: string]: {
      prdsGenerated: number;
      newUsers: number;
    };
  };
}

const METRICS_FILE_PATH = path.join(process.cwd(), "data", "metrics.json");

// Ensure data directory exists
const ensureDataDirectory = async () => {
  const dataDir = path.dirname(METRICS_FILE_PATH);
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
};

// Read metrics from JSON file
const readMetrics = async (): Promise<GlobalMetrics> => {
  try {
    await ensureDataDirectory();
    const data = await fs.readFile(METRICS_FILE_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    // Return default metrics if file doesn't exist
    return {
      totalPRDsGenerated: 0,
      totalUsers: 0,
      sizeBreakdown: {
        small: 0,
        medium: 0,
        large: 0,
      },
      lastUpdated: new Date().toISOString(),
      dailyStats: {},
    };
  }
};

// Write metrics to JSON file
const writeMetrics = async (metrics: GlobalMetrics): Promise<void> => {
  await ensureDataDirectory();
  await fs.writeFile(METRICS_FILE_PATH, JSON.stringify(metrics, null, 2));
};

// GET endpoint to retrieve metrics
export async function GET() {
  try {
    const metrics = await readMetrics();
    return NextResponse.json(metrics);
  } catch (error) {
    console.error("Error reading metrics:", error);
    return NextResponse.json(
      { error: "Failed to read metrics" },
      { status: 500 }
    );
  }
}

// POST endpoint to update metrics
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, size, isNewUser = false } = body;

    if (action !== "prd_generated") {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    const metrics = await readMetrics();
    const today = new Date().toISOString().split("T")[0];

    // Update metrics
    metrics.totalPRDsGenerated += 1;
    metrics.sizeBreakdown[size as keyof typeof metrics.sizeBreakdown] += 1;
    metrics.lastUpdated = new Date().toISOString();

    // Update daily stats
    if (!metrics.dailyStats[today]) {
      metrics.dailyStats[today] = {
        prdsGenerated: 0,
        newUsers: 0,
      };
    }
    metrics.dailyStats[today].prdsGenerated += 1;

    // Count new users (simplified - in real app you'd track unique users)
    if (isNewUser) {
      metrics.totalUsers += 1;
      metrics.dailyStats[today].newUsers += 1;
    }

    // Keep only last 30 days of daily stats
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const cutoffDate = thirtyDaysAgo.toISOString().split("T")[0];

    Object.keys(metrics.dailyStats).forEach((date) => {
      if (date < cutoffDate) {
        delete metrics.dailyStats[date];
      }
    });

    await writeMetrics(metrics);

    return NextResponse.json({ success: true, metrics });
  } catch (error) {
    console.error("Error updating metrics:", error);
    return NextResponse.json(
      { error: "Failed to update metrics" },
      { status: 500 }
    );
  }
}
