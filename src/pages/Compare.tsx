import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Plus, X, Check, Search, Scale } from 'lucide-react';
import { cars, Car } from '../data/cars';

export default function Compare() {
  const [selectedCars, setSelectedCars] = useState<Car[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddCar = (car: Car) => {
    if (selectedCars.length < 3 && !selectedCars.find(c => c.id === car.id)) {
      setSelectedCars([...selectedCars, car]);
      setIsSearchOpen(false);
      setSearchTerm('');
    }
  };

  const handleRemoveCar = (carId: string) => {
    setSelectedCars(selectedCars.filter(c => c.id !== carId));
  };

  const filteredSearchCars = cars.filter(car => 
    car.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    car.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const ComparisonRow = ({ label, renderValue }: { label: string, renderValue: (car: Car) => React.ReactNode }) => (
    <div className="grid grid-cols-4 gap-4 py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors px-4 rounded-xl">
      <div className="col-span-1 font-semibold text-gray-700 flex items-center">{label}</div>
      {selectedCars.map(car => (
        <div key={car.id} className="col-span-1 text-gray-900 font-medium flex items-center justify-center text-center">
          {renderValue(car)}
        </div>
      ))}
      {/* Fill empty slots if less than 3 cars selected */}
      {[...Array(3 - selectedCars.length)].map((_, i) => (
        <div key={`empty-${i}`} className="col-span-1 text-gray-400 text-sm flex items-center justify-center text-center italic">
          -
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
            <Scale className="w-10 h-10 text-red-600" /> Compare Cars
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select up to 3 cars to compare their features, specifications, and prices side-by-side.
          </p>
        </div>

        {selectedCars.length > 0 ? (
          <div className="pb-4">
            {/* Selected Cars Header */}
            <div className="grid grid-cols-4 gap-2 md:gap-6 mb-8 sticky top-16 z-40 bg-gray-50/95 backdrop-blur-md py-4 border-b border-gray-200">
              <div className="col-span-1 flex items-end pb-4">
                <h2 className="text-lg md:text-2xl font-bold text-gray-900">Overview</h2>
              </div>
          
              {selectedCars.map((car) => (
                <div key={car.id} className="col-span-1 relative bg-white rounded-xl md:rounded-2xl p-2 md:p-4 shadow-sm border border-gray-200 flex flex-col items-center text-center">
                  <button 
                    onClick={() => handleRemoveCar(car.id)}
                    className="absolute -top-2 -right-2 md:-top-3 md:-right-3 w-6 h-6 md:w-8 md:h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors shadow-sm z-10"
                  >
                    <X className="w-3 h-3 md:w-4 md:h-4" />
                  </button>
                  <img 
                    src={car.images[0]} 
                    alt={car.name} 
                    className="w-full h-16 md:h-32 object-cover rounded-lg md:rounded-xl mb-2 md:mb-4"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400';
                    }}
                  />
                  <p className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 truncate w-full">{car.brand}</p>
                  <h3 className="text-xs md:text-lg font-bold text-gray-900 mb-1 md:mb-2 leading-tight line-clamp-2">{car.name}</h3>
                  <p className="text-xs md:text-base text-red-600 font-bold mb-2 md:mb-4">₹ {car.priceRange}</p>
                  <Link 
                    to={`/car/${car.id}`}
                    className="w-full bg-gray-900 text-white py-1.5 md:py-2 rounded-lg text-[10px] md:text-sm font-medium hover:bg-gray-800 transition-colors mt-auto"
                  >
                    Details
                  </Link>
                </div>
              ))}

              {/* Add Car Slot */}
              {selectedCars.length < 3 && (
                <div className="col-span-1 bg-white rounded-xl md:rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center p-2 md:p-6 min-h-[140px] md:min-h-[280px]">
                  <div className="w-8 h-8 md:w-16 md:h-16 bg-gray-50 rounded-full flex items-center justify-center mb-2 md:mb-4">
                    <CarIcon className="w-4 h-4 md:w-8 md:h-8 text-gray-400" />
                  </div>
                  <p className="text-[10px] md:text-sm text-gray-500 font-medium mb-2 md:mb-4 text-center hidden md:block">Add another car to compare</p>
                  <button 
                    onClick={() => setIsSearchOpen(true)}
                    className="bg-red-50 text-red-600 hover:bg-red-100 px-2 md:px-6 py-1.5 md:py-2 rounded-full text-[10px] md:text-sm font-medium flex items-center gap-1 md:gap-2 transition-colors"
                  >
                    <Plus className="w-3 h-3 md:w-4 md:h-4" /> <span className="hidden md:inline">Add Car</span><span className="md:hidden">Add</span>
                  </button>
                </div>
              )}
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-200 overflow-hidden mb-20">
              
              {/* Basic Info */}
              <div className="bg-gray-50 px-4 md:px-6 py-3 md:py-4 border-b border-gray-200">
                <h3 className="text-base md:text-lg font-bold text-gray-900">Basic Information</h3>
              </div>
              <div className="p-1 md:p-2">
                <ComparisonRow label="Car Type" renderValue={(car) => car.carType} />
                <ComparisonRow label="Fuel Type" renderValue={(car) => car.fuelType.join(', ')} />
                <ComparisonRow label="Transmission" renderValue={(car) => car.transmission.join(', ')} />
                <ComparisonRow label="Seating Capacity" renderValue={(car) => car.seatingCapacity.join(', ')} />
                <ComparisonRow label="Warranty" renderValue={(car) => car.warranty} />
              </div>

              {/* Engine & Performance */}
              <div className="bg-gray-50 px-4 md:px-6 py-3 md:py-4 border-y border-gray-200 mt-2 md:mt-4">
                <h3 className="text-base md:text-lg font-bold text-gray-900">Engine & Performance</h3>
              </div>
              <div className="p-1 md:p-2">
                <ComparisonRow label="Power" renderValue={(car) => car.engine.power} />
                <ComparisonRow label="Torque" renderValue={(car) => car.engine.torque} />
                <ComparisonRow label="Top Speed" renderValue={(car) => car.engine.topSpeed} />
                <ComparisonRow label="0-100 km/h" renderValue={(car) => car.engine.zeroToHundred} />
              </div>

              {/* Dimensions */}
              <div className="bg-gray-50 px-4 md:px-6 py-3 md:py-4 border-y border-gray-200 mt-2 md:mt-4">
                <h3 className="text-base md:text-lg font-bold text-gray-900">Dimensions & Capacity</h3>
              </div>
              <div className="p-1 md:p-2">
                <ComparisonRow label="Length" renderValue={(car) => car.dimensions.length} />
                <ComparisonRow label="Width" renderValue={(car) => car.dimensions.width} />
                <ComparisonRow label="Height" renderValue={(car) => car.dimensions.height} />
                <ComparisonRow label="Wheelbase" renderValue={(car) => car.dimensions.wheelbase} />
                <ComparisonRow label="Ground Clearance" renderValue={(car) => car.dimensions.groundClearance} />
                <ComparisonRow label="Boot Space" renderValue={(car) => car.dimensions.bootSpace} />
              </div>

              {/* Safety */}
              <div className="bg-gray-50 px-4 md:px-6 py-3 md:py-4 border-y border-gray-200 mt-2 md:mt-4">
                <h3 className="text-base md:text-lg font-bold text-gray-900">Safety</h3>
              </div>
              <div className="p-1 md:p-2">
                <ComparisonRow label="NCAP Rating" renderValue={(car) => (
                  <span className="flex items-center justify-center gap-1 font-bold">
                    {car.ncapRating}
                  </span>
                )} />
                <ComparisonRow label="Key Safety Features" renderValue={(car) => (
                  <ul className="text-xs md:text-sm text-left list-disc pl-3 md:pl-4 space-y-1">
                    {car.safetyFeatures.slice(0, 3).map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                )} />
              </div>

            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-16 text-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Scale className="w-12 h-12 text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No cars selected for comparison</h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Select up to 3 cars to see a detailed side-by-side comparison of their features and specifications.
            </p>
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg shadow-red-600/30 flex items-center gap-2 mx-auto"
            >
              <Plus className="w-5 h-5" /> Select Cars to Compare
            </button>
          </div>
        )}

      </div>

      {/* Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setIsSearchOpen(false)} />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden"
          >
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold text-gray-900">Select a car to compare</h2>
              <button onClick={() => setIsSearchOpen(false)} className="p-2 text-gray-500 hover:bg-gray-200 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search by brand or model..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-gray-900 font-medium"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-white custom-scrollbar">
              {filteredSearchCars.length === 0 ? (
                <div className="text-center py-12 text-gray-500">No cars found matching your search.</div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredSearchCars.map(car => {
                    const isSelected = selectedCars.some(c => c.id === car.id);
                    return (
                      <button
                        key={car.id}
                        onClick={() => handleAddCar(car)}
                        disabled={isSelected}
                        className={`flex items-center gap-4 p-4 rounded-2xl border text-left transition-all ${
                          isSelected 
                            ? 'border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed' 
                            : 'border-gray-200 hover:border-red-500 hover:shadow-md bg-white'
                        }`}
                      >
                        <img 
                          src={car.images[0]} 
                          alt={car.name} 
                          className="w-20 h-16 object-cover rounded-lg"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=200';
                          }}
                        />
                        <div className="flex-1">
                          <p className="text-xs font-bold text-gray-500 uppercase">{car.brand}</p>
                          <h4 className="font-bold text-gray-900">{car.name}</h4>
                          <p className="text-sm text-red-600 font-medium">₹ {car.priceRange}</p>
                        </div>
                        {isSelected && <Check className="w-5 h-5 text-green-500" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}

// Simple Car Icon component for the empty state
function CarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}
