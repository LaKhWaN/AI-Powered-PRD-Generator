"use client";

import { useState, useEffect } from "react";
import { History, FileText, Calendar, Trash2, Eye, Edit } from "lucide-react";
import {
  getPRDHistory,
  deletePRDFromHistory,
  PRDHistoryItem,
} from "@/lib/storage";

interface PRDHistoryProps {
  onViewPRD: (prd: PRDHistoryItem) => void;
  onEditPRD: (prd: PRDHistoryItem) => void;
}

export default function PRDHistory({ onViewPRD, onEditPRD }: PRDHistoryProps) {
  const [history, setHistory] = useState<PRDHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const userHistory = getPRDHistory();
    setHistory(userHistory);
    setLoading(false);
  };

  const handleDelete = (id: string) => {
    if (
      window.confirm(
        "Are you sure you want to delete this PRD from your history?"
      )
    ) {
      const success = deletePRDFromHistory(id);
      if (success) {
        loadHistory();
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getSizeColor = (size: string) => {
    switch (size) {
      case "small":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-blue-100 text-blue-800";
      case "large":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getSizeLabel = (size: string) => {
    switch (size) {
      case "small":
        return "Small";
      case "medium":
        return "Medium";
      case "large":
        return "Large";
      default:
        return size;
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="text-center py-8">
          <History className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No PRD History
          </h3>
          <p className="text-gray-600">
            Your generated PRDs will appear here for easy access.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <History className="w-5 h-5 text-primary-600" />
        <h3 className="text-lg font-semibold text-gray-900">
          Your PRD History
        </h3>
        <span className="text-sm text-gray-500">({history.length} items)</span>
      </div>

      <div className="space-y-4">
        {history.map((item) => (
          <div
            key={item.id}
            className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <h4 className="text-lg font-medium text-gray-900 truncate">
                    {item.title}
                  </h4>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${getSizeColor(
                      item.size
                    )}`}
                  >
                    {getSizeLabel(item.size)}
                  </span>
                </div>

                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(item.createdAt)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <FileText className="w-4 h-4" />
                    <span>
                      {item.content.length.toLocaleString()} characters
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm line-clamp-2">
                  {item.content.substring(0, 200)}...
                </p>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => onViewPRD(item)}
                  className="p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  title="View PRD"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onEditPRD(item)}
                  className="p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  title="Edit PRD"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete from history"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-500 text-center">
          Your PRD history is stored locally in your browser and will persist
          between sessions.
        </p>
      </div>
    </div>
  );
}
