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
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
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
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <TrendingUp className="w-5 h-5 text-primary-600" />
        <h3 className="text-lg font-semibold text-gray-900">
          Platform Statistics
        </h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-4 bg-primary-50 rounded-lg">
          <div className="flex items-center justify-center w-8 h-8 bg-primary-100 rounded-full mx-auto mb-2">
            <FileText className="w-4 h-4 text-primary-600" />
          </div>
          <div className="text-2xl font-bold text-primary-900">
            {formatNumber(metrics.totalPRDsGenerated)}
          </div>
          <div className="text-sm text-primary-700">PRDs Generated</div>
        </div>

        <div className="text-center p-4 bg-green-50 rounded-lg">
          <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-full mx-auto mb-2">
            <Users className="w-4 h-4 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-green-900">
            {formatNumber(metrics.totalUsers)}
          </div>
          <div className="text-sm text-green-700">Active Users</div>
        </div>

        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full mx-auto mb-2">
            <Calendar className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-blue-900">
            {todayStats.prdsGenerated}
          </div>
          <div className="text-sm text-blue-700">Today's PRDs</div>
        </div>

        <div className="text-center p-4 bg-purple-50 rounded-lg">
          <div className="flex items-center justify-center w-8 h-8 bg-purple-100 rounded-full mx-auto mb-2">
            <TrendingUp className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-purple-900">
            {todayStats.newUsers}
          </div>
          <div className="text-sm text-purple-700">New Users Today</div>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-4">
        <h4 className="text-sm font-medium text-gray-700 mb-3">
          PRD Size Distribution
        </h4>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">
              {metrics.sizeBreakdown.small}
            </div>
            <div className="text-sm text-gray-600">Small PRDs</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">
              {metrics.sizeBreakdown.medium}
            </div>
            <div className="text-sm text-gray-600">Medium PRDs</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-gray-900">
              {metrics.sizeBreakdown.large}
            </div>
            <div className="text-sm text-gray-600">Large PRDs</div>
          </div>
        </div>
      </div>

      <div className="text-xs text-gray-500 text-center mt-4">
        Last updated: {new Date(metrics.lastUpdated).toLocaleString()}
      </div>
    </div>
  );
}
