"use client";

import { useState } from "react";
import {
  Sparkles,
  Send,
  FileText,
  Zap,
  Download,
  History,
  TrendingUp,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PRDDisplay from "@/components/PRDDisplay";
import PRDHistory from "@/components/PRDHistory";
import MetricsDisplay from "@/components/MetricsDisplay";
import { generatePRD } from "@/lib/gemini";
import { savePRDToHistory, PRDHistoryItem } from "@/lib/storage";

export type PRDSize = "small" | "mid" | "large";

export interface PRDData {
  productName: string;
  overview: string;
  targetAudience: string;
  objectives: string;
  features: string;
  techRequirements: string;
  timeline: string;
  successMetrics: string;
  size: PRDSize;
}

export default function Home() {
  const [input, setInput] = useState("");
  const [selectedSize, setSelectedSize] = useState<PRDSize>("mid");
  const [generatedPRD, setGeneratedPRD] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentView, setCurrentView] = useState<
    "main" | "history" | "metrics"
  >("main");

  const handleGenerate = async () => {
    if (!input.trim()) {
      alert("Please describe your product idea first!");
      return;
    }

    if (
      !process.env.NEXT_PUBLIC_GEMINI_API_KEY ||
      process.env.NEXT_PUBLIC_GEMINI_API_KEY === "your_gemini_api_key_here"
    ) {
      alert("Please set your Gemini API key in the .env.local file");
      return;
    }

    setIsGenerating(true);

    try {
      // Parse the input and create a structured PRDData object
      const prdData: PRDData = {
        productName: extractProductName(input),
        overview: input,
        targetAudience: "Based on the product description provided",
        objectives: "As outlined in the product description",
        features: "Core features as described in the input",
        techRequirements:
          "Technical requirements to be determined based on features",
        timeline: "Timeline to be defined based on project scope",
        successMetrics: "Success metrics to be established based on objectives",
        size: selectedSize,
      };

      const prd = await generatePRD(prdData);
      setGeneratedPRD(prd);

      // Save to user's history
      const productName = extractProductName(input);
      savePRDToHistory(productName, prd, selectedSize);

      // Update global metrics
      try {
        await fetch("/api/metrics", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            action: "prd_generated",
            size: selectedSize,
            isNewUser: false, // In a real app, you'd track unique users
          }),
        });
      } catch (error) {
        console.error("Error updating metrics:", error);
      }
    } catch (error) {
      console.error("Error generating PRD:", error);
      alert("Failed to generate PRD. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const extractProductName = (text: string): string => {
    // Simple extraction - look for common patterns
    const lines = text.split("\n");
    const firstLine = lines[0].trim();

    // If first line is short, likely a product name
    if (firstLine.length < 50 && firstLine.length > 3) {
      return firstLine;
    }

    // Look for "product called", "app called", etc.
    const patterns = [
      /(?:product|app|service|platform|tool|system) (?:called|named) ([\w\s]+)/i,
      /^([\w\s]{3,30})(?:\s-\s|\s:\s|\.)/,
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match && match[1]) {
        return match[1].trim();
      }
    }

    return "My Product";
  };

  const handleBack = () => {
    setGeneratedPRD(null);
  };

  const handleEdit = () => {
    setGeneratedPRD(null);
  };

  const sizeOptions = [
    {
      value: "small" as PRDSize,
      label: "Small PRD",
      description: "5-10 sections • Perfect for MVPs",
      icon: FileText,
    },
    {
      value: "mid" as PRDSize,
      label: "Medium PRD",
      description: "10-15 sections • Ideal for product launches",
      icon: Sparkles,
    },
    {
      value: "large" as PRDSize,
      label: "Large PRD",
      description: "15+ sections • Enterprise-grade documentation",
      icon: Zap,
    },
  ];

  if (generatedPRD) {
    return (
      <div className="min-h-screen flex flex-col bg-dark-950">
        <Header />
        <div className="flex-1">
          <PRDDisplay
            prd={generatedPRD}
            onBack={handleBack}
            onEdit={handleEdit}
          />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-dark-950">
      <Header />

      <main className="flex-1 flex flex-col">
        {/* Navigation Tabs */}
        <div className="bg-dark-900 border-b border-dark-800">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex space-x-8">
              <button
                onClick={() => setCurrentView("main")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  currentView === "main"
                    ? "border-primary-500 text-primary-400"
                    : "border-transparent text-gray-400 hover:text-gray-200 hover:border-dark-600"
                }`}
              >
                Generate PRD
              </button>
              <button
                onClick={() => setCurrentView("history")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center space-x-2 ${
                  currentView === "history"
                    ? "border-primary-500 text-primary-400"
                    : "border-transparent text-gray-400 hover:text-gray-200 hover:border-dark-600"
                }`}
              >
                <History className="w-4 h-4" />
                <span>History</span>
              </button>
              <button
                onClick={() => setCurrentView("metrics")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center space-x-2 ${
                  currentView === "metrics"
                    ? "border-primary-500 text-primary-400"
                    : "border-transparent text-gray-400 hover:text-gray-700 hover:border-dark-600"
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>Statistics</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-4xl mx-auto">
            {/* Conditional Content Based on View */}
            {currentView === "main" && (
              <>
                {/* Welcome Message */}
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-900/20 rounded-full mb-4">
                    <Sparkles className="w-8 h-8 text-primary-400" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-100 mb-3">
                    Describe Your Product Idea
                  </h2>
                  <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                    Tell me about your product, feature, or project. I'll help
                    you create a comprehensive PRD tailored to your needs.
                  </p>
                </div>
              </>
            )}

            {currentView === "history" && (
              <PRDHistory
                onViewPRD={(prd) => {
                  setGeneratedPRD(prd.content);
                  setCurrentView("main");
                }}
                onEditPRD={(prd) => {
                  setInput(prd.overview || "");
                  setSelectedSize(prd.size as PRDSize);
                  setCurrentView("main");
                }}
              />
            )}

            {currentView === "metrics" && <MetricsDisplay />}

            {currentView === "main" && (
              <>
                {/* Input Area */}
                <div className="bg-dark-900 rounded-2xl shadow-sm border border-dark-800 p-6 mb-6">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Describe your product idea here... 

For example:
• What problem does it solve?
• Who are your target users?
• What are the main features?
• Any specific technical requirements?
• Timeline or goals you have in mind?

The more details you provide, the better PRD I can generate for you!"
                    className="w-full h-64 p-4 border border-dark-600 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-100 placeholder-gray-400 bg-dark-800"
                    disabled={isGenerating}
                  />

                  {/* Character Count */}
                  <div className="text-right mt-2">
                    <span className="text-sm text-gray-400">
                      {input.length} characters
                    </span>
                  </div>
                </div>

                {/* PRD Size Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-300 mb-3">
                    Choose PRD Size:
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {sizeOptions.map((option) => {
                      const IconComponent = option.icon;
                      return (
                        <button
                          key={option.value}
                          onClick={() => setSelectedSize(option.value)}
                          disabled={isGenerating}
                          className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                            selectedSize === option.value
                              ? "border-primary-500 bg-primary-900/20"
                              : "border-dark-700 bg-dark-900 hover:border-primary-400 hover:bg-primary-900/10"
                          } ${
                            isGenerating
                              ? "opacity-50 cursor-not-allowed"
                              : "cursor-pointer"
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            <div
                              className={`p-2 rounded-lg ${
                                selectedSize === option.value
                                  ? "bg-primary-800/30"
                                  : "bg-dark-800"
                              }`}
                            >
                              <IconComponent
                                className={`w-5 h-5 ${
                                  selectedSize === option.value
                                    ? "text-primary-400"
                                    : "text-gray-400"
                                }`}
                              />
                            </div>
                            <div className="flex-1">
                              <h3
                                className={`font-semibold ${
                                  selectedSize === option.value
                                    ? "text-primary-300"
                                    : "text-gray-100"
                                }`}
                              >
                                {option.label}
                              </h3>
                              <p
                                className={`text-sm ${
                                  selectedSize === option.value
                                    ? "text-primary-200"
                                    : "text-gray-400"
                                }`}
                              >
                                {option.description}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Generate Button */}
                <div className="flex justify-center">
                  <button
                    onClick={handleGenerate}
                    disabled={!input.trim() || isGenerating}
                    className="btn-primary flex items-center space-x-3 px-8 py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Generating PRD...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Generate PRD</span>
                      </>
                    )}
                  </button>
                </div>

                {/* API Key Warning */}
                {(!process.env.NEXT_PUBLIC_GEMINI_API_KEY ||
                  process.env.NEXT_PUBLIC_GEMINI_API_KEY ===
                    "your_gemini_api_key_here") && (
                  <div className="mt-6 p-4 bg-yellow-900/20 border border-yellow-700 rounded-lg">
                    <p className="text-yellow-200 text-sm text-center">
                      <strong>Note:</strong> Please set your Gemini API key in
                      the .env.local file to use the AI generation feature.
                    </p>
                  </div>
                )}

                {/* Example Ideas */}
                <div className="mt-12 text-center">
                  <h3 className="text-lg font-semibold text-gray-100 mb-4">
                    Need inspiration? Try these examples:
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                    <button
                      onClick={() =>
                        setInput(
                          "A mobile app that helps users track their daily water intake with smart reminders, social challenges, and health insights. Target audience is health-conscious millennials. Key features include hydration tracking, personalized reminders, social leaderboards, and integration with fitness apps."
                        )
                      }
                      className="p-4 bg-dark-900 border border-dark-700 rounded-lg hover:border-primary-400 hover:bg-primary-900/10 transition-colors text-left"
                      disabled={isGenerating}
                    >
                      <div className="font-medium text-gray-100 mb-1">
                        💧 Hydration Tracker App
                      </div>
                      <div className="text-sm text-gray-400">
                        Mobile app for tracking water intake
                      </div>
                    </button>
                    <button
                      onClick={() =>
                        setInput(
                          "An AI-powered project management tool for remote teams that automatically schedules meetings, tracks project progress, and provides intelligent insights. Target users are remote team managers and project coordinators. Features include smart scheduling, progress tracking, team analytics, and Slack/Teams integration."
                        )
                      }
                      className="p-4 bg-dark-900 border border-dark-700 rounded-lg hover:border-primary-400 hover:bg-primary-900/10 transition-colors text-left"
                      disabled={isGenerating}
                    >
                      <div className="font-medium text-gray-100 mb-1">
                        🚀 AI Project Manager
                      </div>
                      <div className="text-sm text-gray-600">
                        Smart project management for remote teams
                      </div>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
