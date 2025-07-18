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
    <div className="card">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-2 rounded-xl">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-100">
              Platform Statistics
            </h3>
            <p className="text-sm text-gray-400">Real-time usage insights</p>
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-2 text-sm text-gray-400">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span>Live Data</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <div className="text-center p-6 bg-gradient-to-br from-primary-900/20 to-primary-800/10 rounded-2xl border border-primary-700/30 hover-lift group">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div className="text-3xl font-bold text-primary-300 mb-2">
            {formatNumber(metrics.totalPRDsGenerated)}
          </div>
          <div className="text-sm text-primary-200 font-medium">
            PRDs Generated
          </div>
        </div>

        <div className="text-center p-6 bg-gradient-to-br from-green-900/20 to-green-800/10 rounded-2xl border border-green-700/30 hover-lift group">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div className="text-3xl font-bold text-green-300 mb-2">
            {formatNumber(metrics.totalUsers)}
          </div>
          <div className="text-sm text-green-200 font-medium">Active Users</div>
        </div>

        <div className="text-center p-6 bg-gradient-to-br from-blue-900/20 to-blue-800/10 rounded-2xl border border-blue-700/30 hover-lift group">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <div className="text-3xl font-bold text-blue-300 mb-2">
            {todayStats.prdsGenerated}
          </div>
          <div className="text-sm text-blue-200 font-medium">Today's PRDs</div>
        </div>

        <div className="text-center p-6 bg-gradient-to-br from-purple-900/20 to-purple-800/10 rounded-2xl border border-purple-700/30 hover-lift group">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div className="text-3xl font-bold text-purple-300 mb-2">
            {todayStats.newUsers}
          </div>
          <div className="text-sm text-purple-200 font-medium">
            New Users Today
          </div>
        </div>
      </div>

      <div className="border-t border-dark-700 pt-6">
        <h4 className="text-lg font-semibold text-gray-100 mb-4 flex items-center space-x-2">
          <div className="w-1 h-6 bg-gradient-to-b from-primary-500 to-primary-600 rounded-full"></div>
          <span>PRD Size Distribution</span>
        </h4>
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center p-4 bg-dark-800 rounded-xl hover-lift">
            <div className="text-2xl font-bold text-gray-100 mb-1">
              {metrics.sizeBreakdown.small}
            </div>
            <div className="text-sm text-gray-400 font-medium">Small PRDs</div>
          </div>
          <div className="text-center p-4 bg-dark-800 rounded-xl hover-lift">
            <div className="text-2xl font-bold text-gray-100 mb-1">
              {metrics.sizeBreakdown.medium}
            </div>
            <div className="text-sm text-gray-400 font-medium">Medium PRDs</div>
          </div>
          <div className="text-center p-4 bg-dark-800 rounded-xl hover-lift">
            <div className="text-2xl font-bold text-gray-100 mb-1">
              {metrics.sizeBreakdown.large}
            </div>
            <div className="text-sm text-gray-400 font-medium">Large PRDs</div>
          </div>
        </div>
      </div>

      <div className="text-xs text-gray-400 text-center mt-6 pt-4 border-t border-dark-700">
        <div className="flex items-center justify-center space-x-2">
          <div className="w-1 h-1 bg-primary-500 rounded-full"></div>
          <span>Last updated: {new Date(metrics.lastUpdated).toLocaleString()}</span>
          <div className="w-1 h-1 bg-primary-500 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
