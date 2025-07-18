export interface PRDHistoryItem {
  id: string;
  title: string;
  content: string;
  overview?: string;
  size: "small" | "mid" | "large";
  createdAt: string;
  updatedAt: string;
}

export interface UserMetrics {
  totalPRDs: number;
  lastGenerated: string | null;
  favoriteSize: "small" | "mid" | "large" | null;
}

// Local storage keys
const PRD_HISTORY_KEY = "ai-prd-generator-history";
const USER_METRICS_KEY = "ai-prd-generator-metrics";

// Get user's PRD history from local storage
export const getPRDHistory = (): PRDHistoryItem[] => {
  if (typeof window === "undefined") return [];

  try {
    const stored = localStorage.getItem(PRD_HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error reading PRD history:", error);
    return [];
  }
};

// Save PRD to user's history
export const savePRDToHistory = (
  title: string,
  content: string,
  size: "small" | "mid" | "large"
): PRDHistoryItem => {
  const history = getPRDHistory();
  const newPRD: PRDHistoryItem = {
    id: generateId(),
    title,
    content,
    size,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  // Add to beginning of history (most recent first)
  const updatedHistory = [newPRD, ...history];

  // Keep only last 50 PRDs to avoid storage issues
  const trimmedHistory = updatedHistory.slice(0, 50);

  try {
    localStorage.setItem(PRD_HISTORY_KEY, JSON.stringify(trimmedHistory));
    updateUserMetrics(trimmedHistory);
  } catch (error) {
    console.error("Error saving PRD to history:", error);
  }

  return newPRD;
};

// Update PRD in history
export const updatePRDInHistory = (
  id: string,
  updates: Partial<PRDHistoryItem>
): boolean => {
  const history = getPRDHistory();
  const index = history.findIndex((item) => item.id === id);

  if (index === -1) return false;

  history[index] = {
    ...history[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(PRD_HISTORY_KEY, JSON.stringify(history));
    updateUserMetrics(history);
    return true;
  } catch (error) {
    console.error("Error updating PRD in history:", error);
    return false;
  }
};

// Delete PRD from history
export const deletePRDFromHistory = (id: string): boolean => {
  const history = getPRDHistory();
  const filteredHistory = history.filter((item) => item.id !== id);

  try {
    localStorage.setItem(PRD_HISTORY_KEY, JSON.stringify(filteredHistory));
    updateUserMetrics(filteredHistory);
    return true;
  } catch (error) {
    console.error("Error deleting PRD from history:", error);
    return false;
  }
};

// Get user metrics
export const getUserMetrics = (): UserMetrics => {
  if (typeof window === "undefined") {
    return { totalPRDs: 0, lastGenerated: null, favoriteSize: null };
  }

  try {
    const stored = localStorage.getItem(USER_METRICS_KEY);
    return stored
      ? JSON.parse(stored)
      : { totalPRDs: 0, lastGenerated: null, favoriteSize: null };
  } catch (error) {
    console.error("Error reading user metrics:", error);
    return { totalPRDs: 0, lastGenerated: null, favoriteSize: null };
  }
};

// Update user metrics based on history
const updateUserMetrics = (history: PRDHistoryItem[]): void => {
  if (typeof window === "undefined") return;

  const metrics: UserMetrics = {
    totalPRDs: history.length,
    lastGenerated: history.length > 0 ? history[0].createdAt : null,
    favoriteSize: getFavoriteSize(history),
  };

  try {
    localStorage.setItem(USER_METRICS_KEY, JSON.stringify(metrics));
  } catch (error) {
    console.error("Error updating user metrics:", error);
  }
};

// Get favorite PRD size based on usage
const getFavoriteSize = (
  history: PRDHistoryItem[]
): "small" | "mid" | "large" | null => {
  if (history.length === 0) return null;

  const sizeCounts = {
    small: 0,
    mid: 0,
    large: 0,
  };

  history.forEach((item) => {
    sizeCounts[item.size]++;
  });

  const maxCount = Math.max(sizeCounts.small, sizeCounts.mid, sizeCounts.large);

  if (sizeCounts.large === maxCount) return "large";
  if (sizeCounts.mid === maxCount) return "mid";
  if (sizeCounts.small === maxCount) return "small";

  return null;
};

// Generate unique ID
const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Clear all user data
export const clearUserData = (): void => {
  if (typeof window === "undefined") return;

  try {
    localStorage.removeItem(PRD_HISTORY_KEY);
    localStorage.removeItem(USER_METRICS_KEY);
  } catch (error) {
    console.error("Error clearing user data:", error);
  }
};
