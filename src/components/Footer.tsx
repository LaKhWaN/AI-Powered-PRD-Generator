export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-600 mb-4 md:mb-0">
            © 2024 AI PRD Generator. Built with ❤️ for Product Managers.
          </div>
          <div className="flex space-x-6 text-sm text-gray-600">
            <a href="#" className="hover:text-primary-600 transition-colors">
              About
            </a>
            <a href="#" className="hover:text-primary-600 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-primary-600 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-primary-600 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
