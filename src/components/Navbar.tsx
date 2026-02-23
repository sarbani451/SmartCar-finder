import { Link } from 'react-router-dom';
import { CarFront, Search, Scale } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-red-600 p-2 rounded-xl group-hover:bg-red-700 transition-colors">
              <CarFront className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">
              SmartCar <span className="text-red-600">Finder</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors">Home</Link>
            <Link to="/browse" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors flex items-center gap-1">
              <Search className="w-4 h-4" /> Browse Cars
            </Link>
            <Link to="/compare" className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors flex items-center gap-1">
              <Scale className="w-4 h-4" /> Compare
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/browse" className="bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
              Find My Car
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
