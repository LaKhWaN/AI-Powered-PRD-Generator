"use client";

import { useState } from "react";
import { Sparkles, Send, FileText, Zap, Download, History } from "lucide-react";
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
  const [currentView, setCurrentView] = useState<"main" | "history">("main");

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
        <div className="glass-effect border-b border-dark-800/50">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex space-x-1">
              <button
                onClick={() => setCurrentView("main")}
                className={`py-4 px-6 font-semibold text-sm transition-all duration-300 rounded-t-xl ${
                  currentView === "main"
                    ? "bg-dark-900 text-primary-400 border-b-2 border-primary-500 shadow-lg"
                    : "text-gray-400 hover:text-gray-200 hover:bg-dark-800/50"
                }`}
              >
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      currentView === "main" ? "bg-primary-400" : "bg-gray-500"
                    }`}
                  ></div>
                  <span>Generate PRD</span>
                </div>
              </button>
              <button
                onClick={() => setCurrentView("history")}
                className={`py-4 px-6 font-semibold text-sm transition-all duration-300 rounded-t-xl flex items-center space-x-2 ${
                  currentView === "history"
                    ? "bg-dark-900 text-primary-400 border-b-2 border-primary-500 shadow-lg"
                    : "text-gray-400 hover:text-gray-200 hover:bg-dark-800/50"
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    currentView === "history" ? "bg-primary-400" : "bg-gray-500"
                  }`}
                ></div>
                <History className="w-4 h-4" />
                <span>History</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="w-full max-w-5xl mx-auto">
            {/* Conditional Content Based on View */}
            {currentView === "main" && (
              <>
                {/* Welcome Message */}
                <div className="text-center mb-12">
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4 text-shadow">
                    Describe Your{" "}
                    <span className="gradient-text">Product Idea</span>
                  </h2>
                  <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                    Tell me about your product, feature, or project. I'll help
                    you create a comprehensive PRD tailored to your needs.
                  </p>
                  <div className="flex justify-center mt-6 space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
                    <div
                      className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"
                      style={{ animationDelay: "0.4s" }}
                    ></div>
                  </div>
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

            {currentView === "main" && (
              <>
                {/* Input Area */}
                <div className="card mb-8 hover-lift">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-100 flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                      <span>Product Description</span>
                    </h3>
                    <div className="text-sm text-gray-400 bg-dark-800 px-3 py-1 rounded-lg">
                      {input.length} characters
                    </div>
                  </div>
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
                    className="w-full h-72 p-6 border border-dark-600 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-100 placeholder-gray-400 bg-dark-800 text-lg leading-relaxed"
                    disabled={isGenerating}
                  />
                </div>

                {/* PRD Size Selection */}
                <div className="mb-8">
                  <div className="flex items-center space-x-2 mb-4">
                    <h3 className="text-lg font-semibold text-gray-100">
                      Choose PRD Size
                    </h3>
                    <div className="flex-1 h-px bg-gradient-to-r from-dark-700 to-transparent"></div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {sizeOptions.map((option) => {
                      const IconComponent = option.icon;
                      return (
                        <button
                          key={option.value}
                          onClick={() => setSelectedSize(option.value)}
                          disabled={isGenerating}
                          className={`card transition-all duration-300 text-left hover-lift ${
                            selectedSize === option.value
                              ? "ring-2 ring-primary-500 bg-gradient-to-br from-primary-900/20 to-primary-800/10"
                              : "hover:ring-1 hover:ring-primary-400/50"
                          } ${
                            isGenerating
                              ? "opacity-50 cursor-not-allowed"
                              : "cursor-pointer"
                          }`}
                        >
                          <div className="flex items-start space-x-4">
                            <div
                              className={`p-3 rounded-xl ${
                                selectedSize === option.value
                                  ? "bg-gradient-to-br from-primary-600 to-primary-700"
                                  : "bg-dark-800"
                              }`}
                            >
                              <IconComponent
                                className={`w-6 h-6 ${
                                  selectedSize === option.value
                                    ? "text-white"
                                    : "text-gray-400"
                                }`}
                              />
                            </div>
                            <div className="flex-1">
                              <h3
                                className={`font-bold text-lg mb-2 ${
                                  selectedSize === option.value
                                    ? "text-primary-300"
                                    : "text-gray-100"
                                }`}
                              >
                                {option.label}
                              </h3>
                              <p
                                className={`text-sm leading-relaxed ${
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
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    <button
                      onClick={handleGenerate}
                      disabled={!input.trim() || isGenerating}
                      className="btn-primary flex items-center space-x-4 px-10 py-4 text-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-primary-600/20 to-primary-700/20 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                      {isGenerating ? (
                        <>
                          <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Generating PRD...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-6 h-6" />
                          <span>Generate PRD</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* API Key Warning */}
                {(!process.env.NEXT_PUBLIC_GEMINI_API_KEY ||
                  process.env.NEXT_PUBLIC_GEMINI_API_KEY ===
                    "your_gemini_api_key_here") && (
                  <div className="mb-8 p-6 bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-700/50 rounded-2xl">
                    <div className="flex items-center justify-center space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                      <p className="text-yellow-200 text-center font-medium">
                        <strong>Note:</strong> Please set your Gemini API key in
                        the .env.local file to use the AI generation feature.
                      </p>
                    </div>
                  </div>
                )}

                {/* Example Ideas */}
                <div className="mb-16">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-100 mb-3">
                      Need inspiration? Try these examples:
                    </h3>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                      Click on any example to get started quickly
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    <button
                      onClick={() =>
                        setInput(
                          "A mobile app that helps users track their daily water intake with smart reminders, social challenges, and health insights. Target audience is health-conscious millennials. Key features include hydration tracking, personalized reminders, social leaderboards, and integration with fitness apps."
                        )
                      }
                      className="card hover-lift text-left group"
                      disabled={isGenerating}
                    >
                      <div className="flex items-start space-x-4">
                        <div className="text-3xl">💧</div>
                        <div className="flex-1">
                          <div className="font-bold text-gray-100 mb-2 group-hover:text-primary-300 transition-colors">
                            Hydration Tracker App
                          </div>
                          <div className="text-gray-400 text-sm leading-relaxed">
                            Mobile app for tracking water intake with smart
                            reminders and social features
                          </div>
                        </div>
                      </div>
                    </button>
                    <button
                      onClick={() =>
                        setInput(
                          "An AI-powered project management tool for remote teams that automatically schedules meetings, tracks project progress, and provides intelligent insights. Target users are remote team managers and project coordinators. Features include smart scheduling, progress tracking, team analytics, and Slack/Teams integration."
                        )
                      }
                      className="card hover-lift text-left group"
                      disabled={isGenerating}
                    >
                      <div className="flex items-start space-x-4">
                        <div className="text-3xl">🚀</div>
                        <div className="flex-1">
                          <div className="font-bold text-gray-100 mb-2 group-hover:text-primary-300 transition-colors">
                            AI Project Manager
                          </div>
                          <div className="text-gray-400 text-sm leading-relaxed">
                            Smart project management for remote teams with
                            AI-powered insights
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Platform Statistics */}
                <div className="mt-16">
                  <MetricsDisplay />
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
