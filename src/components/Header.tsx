import { FileText } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-primary-100 p-2 rounded-lg">
              <FileText className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                AI PRD Generator
              </h1>
              <p className="text-sm text-gray-600">
                Smart Product Requirements Document Generator
              </p>
            </div>
          </div>
          <div className="text-sm text-gray-500">Powered by AI</div>
        </div>
      </div>
    </header>
  );
}
