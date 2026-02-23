import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, ShieldCheck, Zap, TrendingUp, ChevronRight } from 'lucide-react';
import { cars } from '../data/cars';

export default function Home() {
  const featuredCars = cars.slice(0, 3);

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-gray-900 text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Car" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Find Your <span className="text-red-500">Perfect Drive</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto font-light">
              Discover, compare, and choose from the best cars in India. Tailored to your lifestyle, budget, and driving needs.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/browse" 
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-lg shadow-red-600/30 flex items-center gap-2"
              >
                <Search className="w-5 h-5" /> Start Finding
              </Link>
              <Link 
                to="/compare" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all flex items-center gap-2"
              >
                Compare Cars
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose SmartCar Finder?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We make car buying simple, transparent, and tailored to you.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-gray-50 border border-gray-100 shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Unbiased Reviews</h3>
              <p className="text-gray-600 leading-relaxed">
                Get honest, data-driven insights and verified customer reviews to make an informed decision.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-gray-50 border border-gray-100 shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Smart Match Algorithm</h3>
              <p className="text-gray-600 leading-relaxed">
                Our 10-point filter system guarantees you find cars that perfectly match your specific needs.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-gray-50 border border-gray-100 shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Side-by-Side Compare</h3>
              <p className="text-gray-600 leading-relaxed">
                Compare up to 3 cars simultaneously across 50+ data points to see exactly what you're getting.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trending Cars</h2>
              <p className="text-gray-600">The most searched and loved cars this week.</p>
            </div>
            <Link to="/browse" className="hidden sm:flex items-center gap-1 text-red-600 font-semibold hover:text-red-700 transition-colors">
              View All <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car, index) => (
              <motion.div 
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={car.images[0]} 
                    alt={car.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=600';
                    }}
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm">
                    {car.carType}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-1">{car.brand}</p>
                      <h3 className="text-xl font-bold text-gray-900 leading-tight">{car.name}</h3>
                    </div>
                  </div>
                  <p className="text-lg font-bold text-red-600 mb-4">₹ {car.priceRange}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-md font-medium">{car.fuelType[0]}</span>
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-md font-medium">{car.transmission[0]}</span>
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-md font-medium">{car.seatingCapacity[0]}</span>
                  </div>

                  <Link 
                    to={`/car/${car.id}`}
                    className="block w-full text-center bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-xl font-medium transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link to="/browse" className="inline-flex items-center gap-1 text-red-600 font-semibold hover:text-red-700 transition-colors">
              View All Cars <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-900 rounded-[3rem] p-8 md:p-16 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/20 blur-[100px] -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 blur-[100px] -ml-32 -mb-32" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Need Help Finding <br /><span className="text-red-500">Your Next Car?</span></h2>
                <p className="text-gray-400 text-lg mb-8 max-w-md">
                  Our experts are here to guide you through the process. Reach out to us for personalized recommendations.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                      <Search className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email us at</p>
                      <p className="font-bold">support@smartcarfinder.in</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Call our helpline</p>
                      <p className="font-bold">+91 98765 43210</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl">
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Name" className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500 transition-colors w-full" />
                    <input type="email" placeholder="Email" className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500 transition-colors w-full" />
                  </div>
                  <input type="text" placeholder="Subject" className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500 transition-colors w-full" />
                  <textarea placeholder="Message" rows={4} className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-red-500 transition-colors w-full resize-none"></textarea>
                  <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition-all">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
