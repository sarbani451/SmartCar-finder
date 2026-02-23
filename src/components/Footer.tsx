import { CarFront, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-red-600 p-2 rounded-xl">
                <CarFront className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                SmartCar <span className="text-red-500">Finder</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 max-w-sm mb-6">
              Your ultimate destination to find, compare, and choose the perfect car that fits your lifestyle, budget, and driving needs.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-red-500 transition-colors">Home</a></li>
              <li><a href="/browse" className="hover:text-red-500 transition-colors">Browse Cars</a></li>
              <li><a href="/compare" className="hover:text-red-500 transition-colors">Compare Cars</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Car Reviews</a></li>
              <li><a href="#" className="hover:text-red-500 transition-colors">Car News</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-gray-400">Email:</span>
                <a href="mailto:support@smartcarfinder.in" className="hover:text-red-500 transition-colors">support@smartcarfinder.in</a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400">Phone:</span>
                <a href="tel:+919876543210" className="hover:text-red-500 transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gray-400">Address:</span>
                <span>12th Floor, Cyber Hub, DLF Phase 3, Gurgaon, Haryana 122002</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} SmartCar Finder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
