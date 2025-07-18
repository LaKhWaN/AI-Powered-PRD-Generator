"use client";

import { useState, useEffect } from "react";
import { TrendingUp, Users, FileText, Calendar } from "lucide-react";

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

export default function MetricsDisplay() {
  const [metrics, setMetrics] = useState<GlobalMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      const response = await fetch("/api/metrics");
      if (response.ok) {
        const data = await response.json();
        setMetrics(data);
      }
    } catch (error) {
      console.error("Error fetching metrics:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  const getTodayStats = () => {
    if (!metrics) return { prdsGenerated: 0, newUsers: 0 };
    const today = new Date().toISOString().split("T")[0];
    return metrics.dailyStats[today] || { prdsGenerated: 0, newUsers: 0 };
  };

  if (loading) {
    return (
      <div className="bg-dark-900 rounded-xl shadow-sm border border-dark-800 p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-dark-700 rounded w-1/4 mb-4"></div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-16 bg-dark-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!metrics) {
    return null;
  }

  const todayStats = getTodayStats();

  return (
    <div className="bg-dark-900 rounded-xl shadow-sm border border-dark-800 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <TrendingUp className="w-5 h-5 text-primary-400" />
        <h3 className="text-lg font-semibold text-gray-100">
          Platform Statistics
        </h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-4 bg-primary-900/20 rounded-lg border border-primary-700/30">
          <div className="flex items-center justify-center w-8 h-8 bg-primary-800/40 rounded-full mx-auto mb-2">
            <FileText className="w-4 h-4 text-primary-400" />
          </div>
          <div className="text-2xl font-bold text-primary-300">
            {formatNumber(metrics.totalPRDsGenerated)}
          </div>
          <div className="text-sm text-primary-200">PRDs Generated</div>
        </div>

        <div className="text-center p-4 bg-green-900/20 rounded-lg border border-green-700/30">
          <div className="flex items-center justify-center w-8 h-8 bg-green-800/40 rounded-full mx-auto mb-2">
            <Users className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-2xl font-bold text-green-300">
            {formatNumber(metrics.totalUsers)}
          </div>
          <div className="text-sm text-green-200">Active Users</div>
        </div>

        <div className="text-center p-4 bg-blue-900/20 rounded-lg border border-blue-700/30">
          <div className="flex items-center justify-center w-8 h-8 bg-blue-800/40 rounded-full mx-auto mb-2">
            <Calendar className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-blue-300">
            {todayStats.prdsGenerated}
          </div>
          <div className="text-sm text-blue-200">Today's PRDs</div>
        </div>

        <div className="text-center p-4 bg-purple-900/20 rounded-lg border border-purple-700/30">
          <div className="flex items-center justify-center w-8 h-8 bg-purple-800/40 rounded-full mx-auto mb-2">
            <TrendingUp className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-purple-300">
            {todayStats.newUsers}
          </div>
          <div className="text-sm text-purple-200">New Users Today</div>
        </div>
      </div>

      <div className="border-t border-dark-700 pt-4">
        <h4 className="text-sm font-medium text-gray-300 mb-3">
          PRD Size Distribution
        </h4>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-100">
              {metrics.sizeBreakdown.small}
            </div>
            <div className="text-sm text-gray-400">Small PRDs</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-100">
              {metrics.sizeBreakdown.medium}
            </div>
            <div className="text-sm text-gray-400">Medium PRDs</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-100">
              {metrics.sizeBreakdown.large}
            </div>
            <div className="text-sm text-gray-400">Large PRDs</div>
          </div>
        </div>
      </div>

      <div className="text-xs text-gray-400 text-center mt-4">
        Last updated: {new Date(metrics.lastUpdated).toLocaleString()}
      </div>
    </div>
  );
}
