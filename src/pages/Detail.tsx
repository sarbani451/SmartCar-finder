import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ChevronLeft, Star, Shield, Zap, Gauge, Maximize, 
  Settings, CheckCircle2, AlertCircle, Award, ThumbsUp,
  Sparkles, ShieldCheck, Cpu, Mountain, Anchor, Wind, ArrowUpCircle,
  Car, Armchair
} from 'lucide-react';
import { cars } from '../data/cars';

export default function Detail() {
  const { id } = useParams<{ id: string }>();
  const car = cars.find(c => c.id === id);
  const [activeImage, setActiveImage] = useState(0);

  const IconMap: Record<string, any> = {
    Sparkles, ShieldCheck, Cpu, Zap, Mountain, Anchor, Gauge, Maximize, Wind, ArrowUpCircle
  };

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Car not found</h2>
          <Link to="/browse" className="text-red-600 hover:text-red-700 font-medium">Back to Browse</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-sm">
          <Link to="/browse" className="text-gray-500 hover:text-gray-900 flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" /> Back to Browse
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-500">{car.brand}</span>
          <span className="text-gray-300">/</span>
          <span className="font-medium text-gray-900">{car.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          
          {/* Image Gallery */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 mb-4">
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                src={car.images[activeImage]} 
                alt={car.name} 
                className="w-full h-[400px] md:h-[500px] object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1200';
                }}
              />
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
              {car.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative flex-shrink-0 w-32 h-24 rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-red-600 shadow-md' : 'border-transparent hover:border-gray-300'}`}
                >
                  <img src={img} alt={`${car.name} ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  {activeImage !== idx && <div className="absolute inset-0 bg-black/20" />}
                </button>
              ))}
            </div>

            {/* Overview */}
            <div className="mt-8 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-red-600" /> Overview
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-6">{car.overview}</p>
              <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl flex items-start gap-4">
                <ThumbsUp className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-blue-900 mb-1">Best For</h3>
                  <p className="text-blue-800">{car.bestFor}</p>
                </div>
              </div>
            </div>

            {/* Standout Feature */}
            <div className="mt-8 bg-gradient-to-br from-red-600 to-red-800 p-8 rounded-3xl shadow-xl border border-red-700 text-white relative overflow-hidden group">
              <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
                {(() => {
                  const Icon = IconMap[car.standoutFeature.icon] || Award;
                  return <Icon className="w-48 h-48" />;
                })()}
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                    {(() => {
                      const Icon = IconMap[car.standoutFeature.icon] || Award;
                      return <Icon className="w-6 h-6" />;
                    })()}
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest opacity-80">Standout Feature</span>
                </div>
                <h3 className="text-3xl font-bold mb-3">{car.standoutFeature.title}</h3>
                <p className="text-red-50 leading-relaxed text-lg max-w-2xl">
                  {car.standoutFeature.description}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Info */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 h-full flex flex-col">
              <div className="mb-6">
                <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
                  {car.carType}
                </span>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">{car.name}</h1>
                <p className="text-lg text-gray-500">{car.brand}</p>
              </div>

              <div className="mb-8">
                <p className="text-sm text-gray-500 mb-1">Price Range (Ex-showroom)</p>
                <p className="text-3xl font-bold text-red-600">₹ {car.priceRange}</p>
                <p className="text-sm text-gray-500 mt-2">{car.priceDetails}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <p className="text-xs text-gray-500 mb-1">Fuel Type</p>
                  <p className="font-semibold text-gray-900">{car.fuelType.join(', ')}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <p className="text-xs text-gray-500 mb-1">Transmission</p>
                  <p className="font-semibold text-gray-900">{car.transmission.join(', ')}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <p className="text-xs text-gray-500 mb-1">Seating</p>
                  <p className="font-semibold text-gray-900">{car.seatingCapacity.join(', ')}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <p className="text-xs text-gray-500 mb-1">NCAP Rating</p>
                  <p className="font-semibold text-gray-900 flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> {car.ncapRating}
                  </p>
                </div>
              </div>


            </div>
          </div>
        </div>

        {/* Bento Box Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          
          {/* Engine & Performance */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Zap className="w-5 h-5 text-red-600" /> Performance
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-gray-500">Power</span>
                <span className="font-bold text-gray-900">{car.engine.power}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-gray-500">Torque</span>
                <span className="font-bold text-gray-900">{car.engine.torque}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-gray-500">Top Speed</span>
                <span className="font-bold text-gray-900">{car.engine.topSpeed}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">0-100 km/h</span>
                <span className="font-bold text-gray-900">{car.engine.zeroToHundred}</span>
              </div>
            </div>
          </div>

          {/* Dimensions */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Maximize className="w-5 h-5 text-red-600" /> Dimensions
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-gray-500">Length</span>
                <span className="font-bold text-gray-900">{car.dimensions.length}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-gray-500">Width</span>
                <span className="font-bold text-gray-900">{car.dimensions.width}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-gray-500">Height</span>
                <span className="font-bold text-gray-900">{car.dimensions.height}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-gray-500">Wheelbase</span>
                <span className="font-bold text-gray-900">{car.dimensions.wheelbase}</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <span className="text-gray-500">Ground Clearance</span>
                <span className="font-bold text-gray-900">{car.dimensions.groundClearance}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Boot Space</span>
                <span className="font-bold text-gray-900">{car.dimensions.bootSpace}</span>
              </div>
            </div>
          </div>

          {/* Exterior Highlights */}
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Car className="w-5 h-5 text-red-600" /> Exterior Highlights
            </h2>
            <p className="text-gray-600 mb-6">{car.exteriorDescription}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {car.exteriorFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm text-red-600">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-gray-800">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interior Comfort */}
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Armchair className="w-5 h-5 text-red-600" /> Interior Comfort
            </h2>
            <p className="text-gray-600 mb-6">{car.interiorDescription}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {car.interiorFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm text-red-600">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-gray-800">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Settings className="w-5 h-5 text-red-600" /> Key Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {car.keyFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm text-red-600">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-gray-800">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Safety Features */}
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Shield className="w-5 h-5 text-red-600" /> Safety Features
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {car.safetyFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm text-emerald-600">
                    <Shield className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-gray-800">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pros & Cons */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Pros & Cons</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-emerald-600 font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" /> What we like
                </h3>
                <ul className="space-y-2">
                  {car.pros.map((pro, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600">
                      <span className="text-emerald-500 mt-1">•</span> {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-red-600 font-bold mb-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" /> What could be better
                </h3>
                <ul className="space-y-2">
                  {car.cons.map((con, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-600">
                      <span className="text-red-500 mt-1">•</span> {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>

        {/* Reviews Section */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Verified Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {car.reviews.map((review, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600">
                      {review.user.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{review.user}</p>
                      <p className="text-xs text-gray-500">Verified Owner</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 italic">"{review.comment}"</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
