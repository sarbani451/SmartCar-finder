import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Filter, X, ChevronDown, Check, Search } from 'lucide-react';
import { cars } from '../data/cars';
import { filterOptions } from '../data/filters';

export default function Browse() {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({
    budget: [],
    fuelType: [],
    carType: [],
    mileagePriority: [],
    safetyPriority: [],
    transmission: [],
    primaryUsage: [],
    seatingCapacity: [],
    brand: [],
    drivingStyle: []
  });

  const handleFilterChange = (category: string, value: string) => {
    setActiveFilters(prev => {
      const current = prev[category] || [];
      const updated = current.includes(value)
        ? current.filter(item => item !== value)
        : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  const clearFilters = () => {
    setActiveFilters({
      budget: [],
      fuelType: [],
      carType: [],
      mileagePriority: [],
      safetyPriority: [],
      transmission: [],
      primaryUsage: [],
      seatingCapacity: [],
      brand: [],
      drivingStyle: []
    });
  };

  const carsWithScores = useMemo(() => {
    const weights: Record<string, number> = {
      budgetCategory: 15,
      brand: 10,
      carType: 10,
      fuelType: 10,
      transmission: 10,
      primaryUsage: 10,
      seatingCapacity: 10,
      mileagePriority: 10,
      safetyPriority: 10,
      drivingStyle: 5
    };

    const hasFilters = Object.values(activeFilters).some(v => Array.isArray(v) && v.length > 0);

    const scored = cars.map(car => {
      let score = 0;
      let totalPossible = 0;

      Object.entries(weights).forEach(([category, weight]) => {
        const selectedValues = activeFilters[category];
        if (selectedValues && selectedValues.length > 0) {
          totalPossible += weight;
          const carValue = car[category as keyof typeof car];
          let isMatch = false;
          
          if (Array.isArray(carValue)) {
            isMatch = selectedValues.some(v => carValue.includes(v));
          } else {
            isMatch = selectedValues.includes(carValue as string);
          }

          if (isMatch) {
            score += weight;
          }
        }
      });

      const matchPercentage = totalPossible > 0 ? Math.round((score / totalPossible) * 100) : 0;
      return { ...car, matchScore: matchPercentage };
    });

    if (!hasFilters) return scored;

    // Filter: Show cars that match at least one selected preference
    // Sort: Highest score to lowest
    return scored
      .filter(car => car.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore);
  }, [activeFilters]);

  const FilterSection = ({ title, category, options }: { title: string, category: string, options: string[] }) => (
    <div className="mb-6 border-b border-gray-100 pb-6 last:border-0">
      <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">{title}</h3>
      <div className="space-y-3">
        {options.map(option => {
          const isActive = activeFilters[category]?.includes(option);
          return (
            <label key={option} className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                className="hidden" 
                checked={isActive} 
                onChange={() => handleFilterChange(category, option)} 
              />
              <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${isActive ? 'bg-red-600 border-red-600' : 'border-gray-300 group-hover:border-red-400'}`}>
                {isActive && <Check className="w-3.5 h-3.5 text-white" />}
              </div>
              <span className={`text-sm ${isActive ? 'text-gray-900 font-medium' : 'text-gray-600 group-hover:text-gray-900'}`}>{option}</span>
            </label>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your Perfect Match</h1>
            <p className="text-gray-600">Showing {carsWithScores.length} cars based on your preferences</p>
          </div>
          <button 
            onClick={() => setIsMobileFilterOpen(true)}
            className="md:hidden flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm font-medium text-gray-700"
          >
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Filters (Desktop) */}
          <div className="hidden md:block w-72 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Filter className="w-5 h-5 text-red-600" /> Filters
                </h2>
                <button 
                  onClick={clearFilters}
                  className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
                >
                  Clear All
                </button>
              </div>

              <div className="overflow-y-auto max-h-[calc(100vh-200px)] pr-2 custom-scrollbar">
                <FilterSection title="Budget" category="budgetCategory" options={filterOptions.budget} />
                <FilterSection title="Brand" category="brand" options={filterOptions.brand} />
                <FilterSection title="Car Type" category="carType" options={filterOptions.carType} />
                <FilterSection title="Fuel Type" category="fuelType" options={filterOptions.fuelType} />
                <FilterSection title="Transmission" category="transmission" options={filterOptions.transmission} />
                <FilterSection title="Primary Usage" category="primaryUsage" options={filterOptions.primaryUsage} />
                <FilterSection title="Seating" category="seatingCapacity" options={filterOptions.seatingCapacity} />
                <FilterSection title="Mileage Priority" category="mileagePriority" options={filterOptions.mileagePriority} />
                <FilterSection title="Safety Priority" category="safetyPriority" options={filterOptions.safetyPriority} />
                <FilterSection title="Driving Style" category="drivingStyle" options={filterOptions.drivingStyle} />
              </div>
            </div>
          </div>

          {/* Mobile Filter Drawer */}
          {isMobileFilterOpen && (
            <div className="fixed inset-0 z-50 flex md:hidden">
              <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm" onClick={() => setIsMobileFilterOpen(false)} />
              <motion.div 
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                className="relative w-4/5 max-w-sm bg-white h-full shadow-2xl flex flex-col"
              >
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                  <h2 className="text-lg font-bold text-gray-900">Filters</h2>
                  <button onClick={() => setIsMobileFilterOpen(false)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4">
                  <FilterSection title="Budget" category="budgetCategory" options={filterOptions.budget} />
                  <FilterSection title="Brand" category="brand" options={filterOptions.brand} />
                  <FilterSection title="Car Type" category="carType" options={filterOptions.carType} />
                  <FilterSection title="Fuel Type" category="fuelType" options={filterOptions.fuelType} />
                  <FilterSection title="Transmission" category="transmission" options={filterOptions.transmission} />
                  <FilterSection title="Primary Usage" category="primaryUsage" options={filterOptions.primaryUsage} />
                  <FilterSection title="Seating" category="seatingCapacity" options={filterOptions.seatingCapacity} />
                  <FilterSection title="Mileage Priority" category="mileagePriority" options={filterOptions.mileagePriority} />
                  <FilterSection title="Safety Priority" category="safetyPriority" options={filterOptions.safetyPriority} />
                  <FilterSection title="Driving Style" category="drivingStyle" options={filterOptions.drivingStyle} />
                </div>
                <div className="p-4 border-t border-gray-100 flex gap-4">
                  <button onClick={clearFilters} className="flex-1 py-3 text-gray-700 font-medium bg-gray-100 rounded-xl">Clear All</button>
                  <button onClick={() => setIsMobileFilterOpen(false)} className="flex-1 py-3 text-white font-medium bg-red-600 rounded-xl">Apply</button>
                </div>
              </motion.div>
            </div>
          )}

          {/* Car Grid */}
          <div className="flex-1">
            {carsWithScores.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No cars found</h3>
                <p className="text-gray-500 mb-6 max-w-md mx-auto">We couldn't find any cars matching all your selected filters. Try removing some filters to see more results.</p>
                <button 
                  onClick={clearFilters}
                  className="bg-gray-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {carsWithScores.map((car: any, index) => (
                  <motion.div 
                    key={car.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all group flex flex-col h-full relative"
                  >
                    {car.matchScore > 0 && (
                      <div className="absolute top-3 right-3 z-10">
                        <div className="bg-red-600 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg flex flex-col items-center">
                          <span>{car.matchScore}%</span>
                          <span className="text-[8px] uppercase tracking-tighter opacity-80 leading-none">Match</span>
                        </div>
                      </div>
                    )}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={car.images[0]} 
                        alt={car.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600';
                        }}
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-xs font-bold text-gray-900 shadow-sm">
                        {car.carType}
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-grow">
                      <div className="mb-2">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{car.brand}</p>
                        <h3 className="text-lg font-bold text-gray-900 leading-tight">{car.name}</h3>
                      </div>
                      <div className="flex justify-between items-end mb-4">
                        <p className="text-lg font-bold text-red-600">₹ {car.priceRange}</p>
                        {car.matchScore > 0 && (
                          <p className="text-[10px] text-gray-400 font-medium italic">
                            {car.matchScore}% Match for your preferences
                          </p>
                        )}
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                        <span className="bg-gray-50 text-gray-600 text-[11px] px-2 py-1 rounded border border-gray-100 font-medium">{car.fuelType[0]}</span>
                        <span className="bg-gray-50 text-gray-600 text-[11px] px-2 py-1 rounded border border-gray-100 font-medium">{car.transmission[0]}</span>
                        <span className="bg-gray-50 text-gray-600 text-[11px] px-2 py-1 rounded border border-gray-100 font-medium">{car.seatingCapacity[0]}</span>
                      </div>

                      <Link 
                        to={`/car/${car.id}`}
                        className="block w-full text-center bg-gray-50 hover:bg-red-600 text-gray-900 hover:text-white border border-gray-200 hover:border-red-600 py-2.5 rounded-xl font-medium transition-all"
                      >
                        View Details
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
