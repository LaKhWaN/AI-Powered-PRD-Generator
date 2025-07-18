"use client";

import { useState } from "react";
import { ArrowLeft, Download, Edit, Copy, Check } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { generatePDF } from "@/lib/pdfGenerator";

interface PRDDisplayProps {
  prd: string;
  onBack: () => void;
  onEdit: () => void;
}

export default function PRDDisplay({ prd, onBack, onEdit }: PRDDisplayProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(prd);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const downloadAsPDF = async () => {
    try {
      await generatePDF(prd, "PRD-Document.pdf");
    } catch (error) {
      console.error("Error downloading PDF:", error);
    }
  };

  const downloadAsMarkdown = () => {
    const blob = new Blob([prd], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "PRD-Document.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onBack}
            className="flex items-center text-gray-400 hover:text-gray-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Generator
          </button>

          <div className="flex gap-3">
            <button
              onClick={copyToClipboard}
              className="btn-secondary flex items-center"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2 text-green-600" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy
                </>
              )}
            </button>

            <button
              onClick={downloadAsMarkdown}
              className="btn-secondary flex items-center"
            >
              <Download className="w-4 h-4 mr-2" />
              Markdown
            </button>

            <button
              onClick={downloadAsPDF}
              className="btn-secondary flex items-center"
            >
              <Download className="w-4 h-4 mr-2" />
              PDF
            </button>

            <button onClick={onEdit} className="btn-primary flex items-center">
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </button>
          </div>
        </div>

        <div className="bg-dark-900 rounded-xl shadow-sm border border-dark-800 overflow-hidden">
          <div className="bg-dark-800 px-6 py-4 border-b border-dark-700">
            <h1 className="text-2xl font-bold text-gray-100">Generated PRD</h1>
            <p className="text-gray-400 mt-1">
              Your AI-generated Product Requirements Document
            </p>
          </div>

          <div className="p-6">
            <ReactMarkdown
              className="prose prose-lg max-w-none"
              remarkPlugins={[remarkGfm]}
              components={{
                h1: (props) => (
                  <h1
                    className="text-3xl font-bold text-gray-100 mb-4 mt-8 first:mt-0"
                    {...props}
                  />
                ),
                h2: (props) => (
                  <h2
                    className="text-2xl font-semibold text-gray-200 mb-3 mt-6"
                    {...props}
                  />
                ),
                h3: (props) => (
                  <h3
                    className="text-xl font-medium text-gray-300 mb-2 mt-4"
                    {...props}
                  />
                ),
                h4: (props) => (
                  <h4
                    className="text-lg font-medium text-gray-300 mb-2 mt-3"
                    {...props}
                  />
                ),
                p: (props) => (
                  <p
                    className="mb-4 text-gray-300 leading-relaxed"
                    {...props}
                  />
                ),
                ul: (props) => (
                  <ul
                    className="list-disc list-inside mb-4 space-y-1 text-gray-300 ml-4"
                    {...props}
                  />
                ),
                ol: (props) => (
                  <ol
                    className="list-decimal list-inside mb-4 space-y-1 text-gray-300 ml-4"
                    {...props}
                  />
                ),
                li: (props) => <li className="mb-1" {...props} />,
                strong: (props) => (
                  <strong className="font-semibold text-gray-100" {...props} />
                ),
                em: (props) => <em className="italic" {...props} />,
                blockquote: (props) => (
                  <blockquote
                    className="border-l-4 border-primary-500 pl-4 italic mb-4 text-gray-400 bg-dark-800 py-2"
                    {...props}
                  />
                ),
                table: (props) => (
                  <div className="overflow-x-auto mb-4">
                    <table
                      className="min-w-full border border-dark-600 bg-dark-800"
                      {...props}
                    />
                  </div>
                ),
                thead: (props) => <thead className="bg-dark-700" {...props} />,
                th: (props) => (
                  <th
                    className="border border-dark-600 px-4 py-2 text-left font-semibold text-gray-100"
                    {...props}
                  />
                ),
                td: (props) => (
                  <td
                    className="border border-dark-600 px-4 py-2 text-gray-300"
                    {...props}
                  />
                ),
                code: (props) => {
                  const { className } = props as any;
                  const isInline = !className;
                  if (isInline) {
                    return (
                      <code
                        className="bg-dark-800 px-2 py-1 rounded text-sm font-mono text-gray-200 border border-dark-600"
                        {...props}
                      />
                    );
                  }
                  return (
                    <pre className="bg-dark-800 p-4 rounded-lg mb-4 overflow-x-auto border border-dark-600">
                      <code
                        className="text-sm font-mono text-gray-800"
                        {...props}
                      />
                    </pre>
                  );
                },
                hr: () => <hr className="my-8 border-gray-300" />,
              }}
            >
              {prd}
            </ReactMarkdown>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">
            Need to make changes? You can edit your input or generate a new PRD.
          </p>
          <div className="flex justify-center gap-4">
            <button onClick={onEdit} className="btn-secondary">
              Edit Input
            </button>
            <button onClick={onBack} className="btn-primary">
              Generate New PRD
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
