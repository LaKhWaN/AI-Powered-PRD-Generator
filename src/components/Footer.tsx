import { Heart, Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="glass-effect border-t border-dark-800/50 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex flex-col items-center md:items-start space-y-2">
            <div className="text-sm text-gray-400 flex items-center space-x-2">
              <span>© {new Date().getFullYear()} AI PRD Generator</span>
              <span>•</span>
              <span>Built with</span>
              <Heart className="w-4 h-4 text-red-400 animate-pulse" />
              <span>for Product Managers</span>
            </div>
            <div className="text-xs text-gray-500">
              Empowering product teams with AI-driven documentation
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex space-x-4 text-sm text-gray-400">
              <a
                href="#"
                className="hover:text-primary-400 transition-colors duration-200 hover:scale-110 transform"
              >
                About
              </a>
              <a
                href="#"
                className="hover:text-primary-400 transition-colors duration-200 hover:scale-110 transform"
              >
                Privacy
              </a>
              <a
                href="#"
                className="hover:text-primary-400 transition-colors duration-200 hover:scale-110 transform"
              >
                Terms
              </a>
              <a
                href="#"
                className="hover:text-primary-400 transition-colors duration-200 hover:scale-110 transform"
              >
                Contact
              </a>
            </div>

            <div className="hidden md:block w-px h-6 bg-dark-700"></div>

            <div className="flex space-x-3">
              <a
                href="https://github.com/LaKhWaN"
                className="p-2 text-gray-400 hover:text-primary-400 hover:bg-primary-900/20 rounded-lg transition-all duration-200 hover:scale-110 transform"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/upenderlakhwan"
                className="p-2 text-gray-400 hover:text-primary-400 hover:bg-primary-900/20 rounded-lg transition-all duration-200 hover:scale-110 transform"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/upenderlakhwan/"
                className="p-2 text-gray-400 hover:text-primary-400 hover:bg-primary-900/20 rounded-lg transition-all duration-200 hover:scale-110 transform"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-dark-800/50 text-center">
          <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
            <div className="w-1 h-1 bg-primary-500 rounded-full"></div>
            <span>Made by LaKhWaN</span>
            <div className="w-1 h-1 bg-primary-500 rounded-full"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
