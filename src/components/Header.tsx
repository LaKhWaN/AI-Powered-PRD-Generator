import { FileText, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="glass-effect sticky top-0 z-50 border-b border-dark-800/50">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-3 rounded-xl shadow-lg">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse-slow"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">
                AI PRD Generator
              </h1>
              <p className="text-sm text-gray-400 flex items-center space-x-1">
                <Sparkles className="w-3 h-3" />
                <span>Smart Product Requirements Document Generator</span>
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>Powered by AI</span>
            </div>
            <div className="bg-gradient-to-r from-primary-900/20 to-primary-800/10 px-4 py-2 rounded-lg border border-primary-700/30">
              <span className="text-sm font-medium text-primary-300">v2.0</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
