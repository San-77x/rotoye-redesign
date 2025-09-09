export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Company Info */}
          <div className="mb-6 md:mb-0">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Rotoye</h3>
            <p className="text-gray-600 text-sm">
              Smart Battery and Smart Charger
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
            <nav className="flex space-x-6 text-sm">
              <a
                href="#"
                className="text-gray-600 hover:text-gray-900 duration-300"
              >
                About
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-gray-900 duration-300"
              >
                Products
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-gray-900 duration-300"
              >
                Contact
              </a>
            </nav>

            <div className="text-gray-500 text-sm">
              © 2025 Rotoye. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
