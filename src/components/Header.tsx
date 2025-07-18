import { FileText } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-dark-900 border-b border-dark-800 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-primary-900/20 p-2 rounded-lg">
              <FileText className="w-6 h-6 text-primary-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-100">
                AI PRD Generator
              </h1>
              <p className="text-sm text-gray-400">
                Smart Product Requirements Document Generator
              </p>
            </div>
          </div>
          <div className="text-sm text-gray-400">Powered by AI</div>
        </div>
      </div>
    </header>
  );
}
