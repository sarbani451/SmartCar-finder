export interface Car {
  id: string;
  name: string;
  brand: string;
  priceRange: string;
  budgetCategory: string[];
  fuelType: string[];
  carType: string;
  mileagePriority: string[];
  safetyPriority: string;
  transmission: string[];
  primaryUsage: string[];
  seatingCapacity: string[];
  drivingStyle: string[];
  images: string[];
  overview: string;
  priceDetails: string;
  warranty: string;
  engine: {
    topSpeed: string;
    zeroToHundred: string;
    power: string;
    torque: string;
  };
  dimensions: {
    length: string;
    width: string;
    height: string;
    wheelbase: string;
    bootSpace: string;
    groundClearance: string;
  };
  interiorDescription: string;
  exteriorDescription: string;
  interiorFeatures: string[];
  exteriorFeatures: string[];
  keyFeatures: string[];
  safetyFeatures: string[];
  ncapRating: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  awards: string[];
  standoutFeature: {
    title: string;
    description: string;
    icon: string;
  };
  reviews: {
    user: string;
    rating: number;
    comment: string;
  }[];
}

export const cars: Car[] = [
  {
    id: "creta",
    name: "Hyundai Creta",
    brand: "Hyundai",
    priceRange: "11.00 - 20.15 Lakh",
    budgetCategory: ["8-12 lakh", "12-18 lakh", "18-25 lakh"],
    fuelType: ["Petrol", "Diesel"],
    carType: "SUV",
    mileagePriority: ["Balanced", "High Mileage"],
    safetyPriority: "Moderate Safety",
    transmission: ["Manual", "Automatic"],
    primaryUsage: ["City Driving", "Highway Driving", "Family Use"],
    seatingCapacity: ["5 Seater"],
    drivingStyle: ["Comfort", "Balanced"],
    images: [
      "https://stimg.cardekho.com/images/carexteriorimages/930x620/Hyundai/Creta/7695/1651645683867/front-left-side-47.jpg"
    ],
    overview: "The Hyundai Creta is a popular compact SUV known for its feature-rich interior, comfortable ride, and striking design.",
    priceDetails: "Starts at ₹11.00 Lakh and goes up to ₹20.15 Lakh (Ex-showroom).",
    warranty: "3 Years / 100,000 km",
    engine: {
      topSpeed: "195 km/h",
      zeroToHundred: "10.5 sec",
      power: "113 - 158 bhp",
      torque: "144 - 253 Nm"
    },
    dimensions: {
      length: "4330 mm",
      width: "1790 mm",
      height: "1635 mm",
      wheelbase: "2610 mm",
      bootSpace: "433 Liters",
      groundClearance: "190 mm"
    },
    interiorDescription: "Premium dual-tone interior with a panoramic sunroof, ventilated seats, and a 10.25-inch touchscreen infotainment system.",
    exteriorDescription: "Bold parametric jewel grille, LED headlamps, and distinctive connected taillamps.",
    interiorFeatures: ["Panoramic Sunroof", "Ventilated Front Seats", "10.25-inch Touchscreen", "Bose 8-Speaker System", "Ambient Lighting"],
    exteriorFeatures: ["Parametric Jewel Grille", "LED MFR Headlamps", "17-inch Diamond Cut Alloys", "Connected LED Taillamps", "Roof Rails"],
    keyFeatures: ["Panoramic Sunroof", "Ventilated Seats", "Bose Premium Sound System", "10.25-inch Touchscreen", "Wireless Charging"],
    safetyFeatures: ["6 Airbags", "ABS with EBD", "Electronic Stability Control", "Hill Start Assist", "Level 2 ADAS"],
    ncapRating: "3 Stars",
    pros: ["Feature-loaded", "Refined engines", "Comfortable ride quality", "Strong resale value", "Extensive service network"],
    cons: ["Polarizing design", "Average safety rating", "Top variants are expensive", "Waiting period for certain colors"],
    bestFor: "Urban families looking for a comfortable and feature-rich daily driver.",
    awards: ["Compact SUV of the Year 2021"],
    standoutFeature: {
      title: "Parametric Jewel Grille",
      description: "The Creta's standout design element that seamlessly integrates the LED DRLs into the grille for a futuristic look.",
      icon: "Sparkles"
    },
    reviews: [
      { user: "Rahul S.", rating: 5, comment: "Absolutely love the comfort and features. The panoramic sunroof is a hit with the kids." },
      { user: "Priya M.", rating: 4, comment: "Great car for city driving, but I wish the safety rating was better." }
    ]
  },
  {
    id: "nexon",
    name: "Tata Nexon",
    brand: "Tata",
    priceRange: "8.15 - 15.80 Lakh",
    budgetCategory: ["8-12 lakh", "12-18 lakh"],
    fuelType: ["Petrol", "Diesel", "Electric"],
    carType: "SUV",
    mileagePriority: ["Balanced", "High Mileage"],
    safetyPriority: "High Safety",
    transmission: ["Manual", "Automatic"],
    primaryUsage: ["City Driving", "Highway Driving", "Family Use"],
    seatingCapacity: ["5 Seater"],
    drivingStyle: ["Comfort", "Balanced"],
    images: [
      "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/157809/tata-nexon-left-front-three-quarter3.jpeg?isig=0&wm=4&q=80"
    ],
    overview: "The Tata Nexon is a stylish and safe compact SUV that offers a great mix of performance, comfort, and robust build quality.",
    priceDetails: "Starts at ₹8.15 Lakh and goes up to ₹15.80 Lakh (Ex-showroom).",
    warranty: "3 Years / 100,000 km",
    engine: {
      topSpeed: "180 km/h",
      zeroToHundred: "11.6 sec",
      power: "113 - 118 bhp",
      torque: "170 - 260 Nm"
    },
    dimensions: {
      length: "3995 mm",
      width: "1804 mm",
      height: "1620 mm",
      wheelbase: "2498 mm",
      bootSpace: "382 Liters",
      groundClearance: "208 mm"
    },
    interiorDescription: "Modern cabin with a floating touchscreen, digital instrument cluster, and premium upholstery.",
    exteriorDescription: "Coupe-like roofline, aggressive front fascia, and striking LED DRLs.",
    interiorFeatures: ["Floating 10.25-inch Touchscreen", "Digital Instrument Cluster", "Ventilated Seats", "Air Purifier", "JBL Speakers"],
    exteriorFeatures: ["Bi-Function LED Headlamps", "Sequential LED DRLs", "16-inch Alloy Wheels", "Shark Fin Antenna", "Hidden Rear Door Handles"],
    keyFeatures: ["Electric Sunroof", "Ventilated Front Seats", "10.25-inch Infotainment", "360-degree Camera", "JBL Sound System"],
    safetyFeatures: ["6 Airbags standard", "ABS with EBD", "ESP", "Traction Control", "Roll Over Mitigation"],
    ncapRating: "5 Stars",
    pros: ["Excellent safety rating", "Striking design", "Feature-rich", "Solid build quality", "Good ground clearance"],
    cons: ["AMT gearbox could be smoother", "Rear visibility is limited", "Fit and finish could be better in some areas", "Engine can be noisy at high RPMs"],
    bestFor: "Safety-conscious buyers wanting a stylish and capable compact SUV.",
    awards: ["Safest Car in India 2018"],
    standoutFeature: {
      title: "5-Star Safety Rating",
      description: "The Nexon was the first Indian car to achieve a full 5-star adult safety rating from Global NCAP.",
      icon: "ShieldCheck"
    },
    reviews: [
      { user: "Amit K.", rating: 5, comment: "Built like a tank. Feels very safe on the highway." },
      { user: "Neha R.", rating: 4, comment: "Love the design and features, but the AMT is a bit jerky in city traffic." }
    ]
  },
  {
    id: "xuv700",
    name: "Mahindra XUV700",
    brand: "Mahindra",
    priceRange: "13.99 - 26.99 Lakh",
    budgetCategory: ["12-18 lakh", "18-25 lakh", "25+ lakh"],
    fuelType: ["Petrol", "Diesel"],
    carType: "SUV",
    mileagePriority: ["Performance", "Balanced"],
    safetyPriority: "High Safety",
    transmission: ["Manual", "Automatic"],
    primaryUsage: ["Highway Driving", "Family Use", "City Driving", "Off-road"],
    seatingCapacity: ["5 Seater", "7 Seater"],
    drivingStyle: ["Performance", "Comfort"],
    images: [
      "https://c.ndtvimg.com/2021-08/gpv6cheg_mahindra-xuv700_625x300_14_August_21.jpg"
    ],
    overview: "The Mahindra XUV700 is a premium mid-size SUV offering powerful engines, advanced technology, and a spacious cabin.",
    priceDetails: "Starts at ₹13.99 Lakh and goes up to ₹26.99 Lakh (Ex-showroom).",
    warranty: "3 Years / 100,000 km",
    engine: {
      topSpeed: "200 km/h",
      zeroToHundred: "9.5 sec",
      power: "197 - 182 bhp",
      torque: "380 - 450 Nm"
    },
    dimensions: {
      length: "4695 mm",
      width: "1890 mm",
      height: "1755 mm",
      wheelbase: "2750 mm",
      bootSpace: "240 Liters (all seats up)",
      groundClearance: "200 mm"
    },
    interiorDescription: "Luxurious cabin with a massive dual-screen setup, panoramic sunroof, and premium leatherette seats.",
    exteriorDescription: "Imposing stance, distinctive C-shaped LED DRLs, and flush door handles.",
    interiorFeatures: ["Dual 10.25-inch Screens", "Panoramic Skyroof", "Sony 12-Speaker System", "6-Way Powered Driver Seat", "Dual-Zone Climate Control"],
    exteriorFeatures: ["C-Shaped LED DRLs", "Smart Door Handles", "18-inch Diamond Cut Alloys", "Arrow-Head LED Taillamps", "Clear-View Roof"],
    keyFeatures: ["AdrenoX Connect", "Panoramic Skyroof", "Sony 3D Audio", "Dual 10.25-inch Screens", "Memory Seats"],
    safetyFeatures: ["7 Airbags", "Level 2 ADAS", "Driver Drowsiness Alert", "360-degree Camera", "ESP"],
    ncapRating: "5 Stars",
    pros: ["Powerful engines", "Loaded with tech", "Excellent safety", "Spacious and premium cabin", "Advanced ADAS features"],
    cons: ["Long waiting periods", "Third row is cramped", "Fuel efficiency is low for petrol", "Large dimensions make it tricky in tight city traffic"],
    bestFor: "Large families looking for a powerful, tech-laden, and safe highway cruiser.",
    awards: ["Indian Car of the Year 2022"],
    standoutFeature: {
      title: "AdrenoX Intelligence",
      description: "A sophisticated cockpit featuring dual 10.25-inch screens and over 60 connected car features.",
      icon: "Cpu"
    },
    reviews: [
      { user: "Vikram S.", rating: 5, comment: "The power is addictive and the ADAS features work surprisingly well on our highways." },
      { user: "Anjali D.", rating: 4, comment: "Great car, but the third row is strictly for kids." }
    ]
  },
  {
    id: "city",
    name: "Honda City",
    brand: "Honda",
    priceRange: "11.82 - 16.30 Lakh",
    budgetCategory: ["8-12 lakh", "12-18 lakh"],
    fuelType: ["Petrol", "Hybrid"],
    carType: "Sedan",
    mileagePriority: ["High Mileage", "Balanced"],
    safetyPriority: "High Safety",
    transmission: ["Manual", "Automatic"],
    primaryUsage: ["City Driving", "Highway Driving", "Family Use"],
    seatingCapacity: ["5 Seater"],
    drivingStyle: ["Comfort", "Balanced"],
    images: [
      "https://i0.wp.com/bestsellingcarsblog.com/wp-content/uploads/2022/05/Honda-City-Vietnam-April-2022.jpg?resize=600%2C400"
    ],
    overview: "The Honda City is an iconic mid-size sedan known for its refined engine, spacious interior, and reliable performance.",
    priceDetails: "Starts at ₹11.82 Lakh and goes up to ₹16.30 Lakh (Ex-showroom).",
    warranty: "3 Years / Unlimited km",
    engine: {
      topSpeed: "190 km/h",
      zeroToHundred: "10.2 sec",
      power: "119 bhp",
      torque: "145 Nm"
    },
    dimensions: {
      length: "4583 mm",
      width: "1748 mm",
      height: "1489 mm",
      wheelbase: "2600 mm",
      bootSpace: "506 Liters",
      groundClearance: "165 mm"
    },
    interiorDescription: "Elegant dual-tone interior with plush seating, ample legroom, and an 8-inch touchscreen.",
    exteriorDescription: "Sleek and aerodynamic design with sharp LED headlamps and Z-shaped 3D wrap-around LED tail lamps.",
    interiorFeatures: ["Soft-Touch Dashboard", "Plush Leatherette Upholstery", "8-inch Display Audio", "One-Touch Electric Sunroof", "Rear AC Vents"],
    exteriorFeatures: ["Full LED Headlamps", "Z-Shaped LED Taillamps", "16-inch Diamond Cut Alloys", "Shark Fin Antenna", "Chrome Door Handles"],
    keyFeatures: ["LaneWatch Camera", "Electric Sunroof", "8-inch Touchscreen", "Honda Connect", "Ambient Lighting"],
    safetyFeatures: ["6 Airbags", "Honda Sensing (ADAS)", "Vehicle Stability Assist", "Hill Start Assist", "TPMS"],
    ncapRating: "5 Stars (ASEAN NCAP)",
    pros: ["Refined i-VTEC engine", "Spacious cabin", "Reliable", "Elegant design", "Great rear seat comfort"],
    cons: ["Infotainment system feels dated", "Low ground clearance", "Build quality feels lighter than European rivals", "No diesel engine option anymore"],
    bestFor: "Executives and families who prefer the comfort and elegance of a sedan.",
    awards: ["Sedan of the Year 2021"],
    standoutFeature: {
      title: "i-VTEC Engine",
      description: "Honda's legendary high-revving engine that offers a perfect balance of performance and fuel efficiency.",
      icon: "Zap"
    },
    reviews: [
      { user: "Rohan B.", rating: 5, comment: "The i-VTEC engine is a gem. Smooth, refined, and surprisingly fuel-efficient." },
      { user: "Kavita S.", rating: 4, comment: "Very comfortable for long drives, but you have to be careful over large speed breakers." }
    ]
  },
  {
    id: "thar",
    name: "Mahindra Thar",
    brand: "Mahindra",
    priceRange: "11.25 - 17.60 Lakh",
    budgetCategory: ["8-12 lakh", "12-18 lakh"],
    fuelType: ["Petrol", "Diesel"],
    carType: "SUV",
    mileagePriority: ["Balanced", "Performance"],
    safetyPriority: "Moderate Safety",
    transmission: ["Manual", "Automatic"],
    primaryUsage: ["Off-road", "City Driving", "Highway Driving"],
    seatingCapacity: ["4 Seater"],
    drivingStyle: ["Performance", "Balanced"],
    images: [
      "https://auto.hindustantimes.com/cms-images/mahindra_thar-facelift/images/exterior_mahindra-thar_front-left_930x620.jpg?imwidth=420"
    ],
    overview: "The Mahindra Thar is a legendary lifestyle SUV that offers unmatched off-road capability combined with modern comforts.",
    priceDetails: "Starts at ₹11.25 Lakh and goes up to ₹17.60 Lakh (Ex-showroom).",
    warranty: "3 Years / 100,000 km",
    engine: {
      topSpeed: "155 km/h",
      zeroToHundred: "14.0 sec",
      power: "116 - 150 bhp",
      torque: "300 - 320 Nm"
    },
    dimensions: {
      length: "3985 mm",
      width: "1820 mm",
      height: "1844 mm",
      wheelbase: "2450 mm",
      bootSpace: "600 Liters (with rear seats folded)",
      groundClearance: "226 mm"
    },
    interiorDescription: "Washable interior with drizzle resistant infotainment screen and roof-mounted speakers.",
    exteriorDescription: "Classic jeep silhouette, round headlamps, and imposing grille.",
    interiorFeatures: ["Washable Floor with Drains", "Drizzle-Resistant Screen", "Roof-Mounted Speakers", "Adventure Statistics Display", "Sporty Front Seats"],
    exteriorFeatures: ["Classic Round Headlamps", "Signature 6-Slot Grille", "18-inch Deep Silver Alloys", "Removable Hard/Soft Top", "Tailgate Mounted Spare"],
    keyFeatures: ["4x4 with Low Range", "Removable Doors", "Convertible Top Option", "7-inch Touchscreen", "Adventure Statistics"],
    safetyFeatures: ["Dual Airbags", "ABS with EBD", "ESP with Roll-over Mitigation", "Hill Hold & Descent Control", "Roll Cage"],
    ncapRating: "4 Stars",
    pros: ["Unmatched off-road capability", "Immense road presence", "Improved ride quality over predecessor", "Iconic design", "Strong diesel engine"],
    cons: ["Bumpy ride", "Impractical boot space with 4 passengers", "Ingress and egress is difficult for elderly", "Wind noise at high speeds"],
    bestFor: "Adventure enthusiasts and those looking for a lifestyle vehicle with immense street presence.",
    awards: ["Lifestyle SUV of the Year 2021"],
    standoutFeature: {
      title: "True 4x4 Capability",
      description: "Equipped with a dedicated low-range transfer case, making it a formidable machine for any terrain.",
      icon: "Mountain"
    },
    reviews: [
      { user: "Karan M.", rating: 5, comment: "Nothing beats the feeling of driving a Thar. It goes anywhere." },
      { user: "Sneha P.", rating: 3, comment: "Looks great, but the ride is too bouncy for daily city commutes." }
    ]
  },
  {
    id: "fortuner",
    name: "Toyota Fortuner",
    brand: "Toyota",
    priceRange: "33.43 - 51.44 Lakh",
    budgetCategory: ["25+ lakh"],
    fuelType: ["Petrol", "Diesel"],
    carType: "SUV",
    mileagePriority: ["Balanced", "Performance"],
    safetyPriority: "High Safety",
    transmission: ["Manual", "Automatic"],
    primaryUsage: ["Highway Driving", "Off-road", "Family Use", "City Driving"],
    seatingCapacity: ["7 Seater"],
    drivingStyle: ["Performance", "Comfort"],
    images: [
      "https://www.carblogindia.com/wp-content/uploads/2020/04/toyota-fortuner-facelift-featured-1.jpg"
    ],
    overview: "The Toyota Fortuner is a robust and reliable full-size SUV known for its bulletproof reliability, strong resale value, and off-road prowess.",
    priceDetails: "Starts at ₹33.43 Lakh and goes up to ₹51.44 Lakh (Ex-showroom).",
    warranty: "3 Years / 100,000 km",
    engine: {
      topSpeed: "190 km/h",
      zeroToHundred: "11.2 sec",
      power: "164 - 201 bhp",
      torque: "245 - 500 Nm"
    },
    dimensions: {
      length: "4795 mm",
      width: "1855 mm",
      height: "1835 mm",
      wheelbase: "2745 mm",
      bootSpace: "296 Liters (all seats up)",
      groundClearance: "225 mm"
    },
    interiorDescription: "Spacious and durable interior with leather upholstery, ventilated seats, and an 8-inch infotainment system.",
    exteriorDescription: "Aggressive front fascia, sleek LED headlamps, and a muscular stance.",
    interiorFeatures: ["Premium Leather Upholstery", "Ventilated Front Seats", "8-inch Infotainment", "11-Speaker JBL System", "Dual-Zone Auto AC"],
    exteriorFeatures: ["Muscular Front Grille", "Sleek LED Headlamps", "18-inch Super Chrome Alloys", "Chrome Window Beltline", "Kick-Sensor Power Tailgate"],
    keyFeatures: ["Ventilated Seats", "Powered Tailgate", "11-speaker JBL Audio", "Connected Car Tech", "Dual Zone AC"],
    safetyFeatures: ["7 Airbags", "VSC", "Hill Assist Control", "Traction Control", "ABS with EBD"],
    ncapRating: "5 Stars (ASEAN NCAP)",
    pros: ["Bulletproof reliability", "Excellent resale value", "Powerful diesel engine", "Strong off-road capability", "Commanding road presence"],
    cons: ["Expensive", "Ride quality is stiff", "Interior feels dated compared to luxury rivals", "Steering is heavy at low speeds"],
    bestFor: "Buyers seeking a reliable, imposing, and capable full-size SUV.",
    awards: ["Premium SUV of the Year"],
    standoutFeature: {
      title: "Bulletproof Reliability",
      description: "Known for its extreme durability and ability to clock lakhs of kilometers with minimal maintenance.",
      icon: "Anchor"
    },
    reviews: [
      { user: "Rajesh K.", rating: 5, comment: "It's a tank. Maintenance is low and it commands respect on the road." },
      { user: "Meera V.", rating: 4, comment: "Great car, but the ride can be a bit harsh on bad roads." }
    ]
  },
  {
    id: "swift",
    name: "Maruti Suzuki Swift",
    brand: "Maruti Suzuki",
    priceRange: "5.99 - 9.03 Lakh",
    budgetCategory: ["5-8 lakh", "8-12 lakh"],
    fuelType: ["Petrol", "CNG"],
    carType: "Hatchback",
    mileagePriority: ["High Mileage", "Balanced"],
    safetyPriority: "Moderate Safety",
    transmission: ["Manual", "Automatic"],
    primaryUsage: ["City Driving", "Family Use"],
    seatingCapacity: ["5 Seater"],
    drivingStyle: ["Comfort", "Balanced"],
    images: [
      "https://stimg.cardekho.com/images/carexteriorimages/930x620/Maruti/Swift/10402/1688128138547/exterior-image-166.jpg"
    ],
    overview: "The Maruti Suzuki Swift is a sporty and efficient hatchback that has been a favorite among Indian buyers for its peppy engine and agile handling.",
    priceDetails: "Starts at ₹5.99 Lakh and goes up to ₹9.03 Lakh (Ex-showroom).",
    warranty: "2 Years / 40,000 km",
    engine: {
      topSpeed: "165 km/h",
      zeroToHundred: "12.5 sec",
      power: "88 bhp",
      torque: "113 Nm"
    },
    dimensions: {
      length: "3845 mm",
      width: "1735 mm",
      height: "1530 mm",
      wheelbase: "2450 mm",
      bootSpace: "268 Liters",
      groundClearance: "163 mm"
    },
    interiorDescription: "Sporty all-black interior with a flat-bottom steering wheel and a 7-inch SmartPlay Studio infotainment system.",
    exteriorDescription: "Dynamic styling with a bold honeycomb grille, precision-cut alloys, and floating roof design.",
    interiorFeatures: ["Flat-Bottom Steering Wheel", "Sporty All-Black Theme", "7-inch SmartPlay Studio", "Auto Climate Control", "Keyless Entry & Go"],
    exteriorFeatures: ["Bold Honeycomb Grille", "Precision-Cut Alloy Wheels", "LED Projector Headlamps", "Floating Roof Design", "LED Taillamps"],
    keyFeatures: ["7-inch Touchscreen", "Cruise Control", "Auto AC", "Keyless Entry", "Push Button Start"],
    safetyFeatures: ["Dual Airbags", "ABS with EBD", "ESP with Hill Hold", "Reverse Parking Sensors", "ISOFIX"],
    ncapRating: "2 Stars",
    pros: ["Peppy engine", "Excellent fuel efficiency", "Fun to drive", "Low maintenance cost", "Great for city commuting"],
    cons: ["Poor safety rating", "Build quality feels light", "Rear seat space is tight for three", "Lacks some premium features"],
    bestFor: "First-time buyers and city commuters looking for a fun and efficient hatchback.",
    awards: ["Hatchback of the Year"],
    standoutFeature: {
      title: "Peppy Performance",
      description: "The Swift's lightweight chassis and responsive engine make it one of the most fun-to-drive hatchbacks.",
      icon: "Gauge"
    },
    reviews: [
      { user: "Suresh T.", rating: 5, comment: "Perfect city car. Very easy to park and gives great mileage." },
      { user: "Pooja L.", rating: 3, comment: "Fun to drive, but the safety rating is a concern." }
    ]
  },
  {
    id: "punch",
    name: "Tata Punch",
    brand: "Tata",
    priceRange: "6.13 - 10.20 Lakh",
    budgetCategory: ["5-8 lakh", "8-12 lakh"],
    fuelType: ["Petrol", "CNG", "Electric"],
    carType: "SUV",
    mileagePriority: ["High Mileage", "Balanced"],
    safetyPriority: "High Safety",
    transmission: ["Manual", "Automatic"],
    primaryUsage: ["City Driving", "Family Use", "Highway Driving"],
    seatingCapacity: ["5 Seater"],
    drivingStyle: ["Comfort", "Balanced"],
    images: [
      "https://kaveritata.com/blog/wp-content/uploads/2025/07/WhatsApp-Image-2025-07-09-at-3.40.26-PM-1024x578.jpeg"
    ],
    overview: "The Tata Punch is a micro-SUV that offers the rugged styling and high ground clearance of an SUV in a compact footprint.",
    priceDetails: "Starts at ₹6.13 Lakh and goes up to ₹10.20 Lakh (Ex-showroom).",
    warranty: "3 Years / 100,000 km",
    engine: {
      topSpeed: "150 km/h",
      zeroToHundred: "14.5 sec",
      power: "86 bhp",
      torque: "115 Nm"
    },
    dimensions: {
      length: "3827 mm",
      width: "1742 mm",
      height: "1615 mm",
      wheelbase: "2445 mm",
      bootSpace: "366 Liters",
      groundClearance: "187 mm"
    },
    interiorDescription: "Practical and spacious cabin with 90-degree opening doors and a 7-inch floating touchscreen.",
    exteriorDescription: "Muscular SUV design with split headlamps, thick cladding, and stylish alloy wheels.",
    interiorFeatures: ["90-Degree Opening Doors", "Flat Rear Floor", "7-inch Floating Touchscreen", "Auto Climate Control", "Cooled Glovebox"],
    exteriorFeatures: ["Split LED DRLs & Headlamps", "R16 Diamond Cut Alloys", "Signature LED Taillamps", "Roof Rails", "Cladding on Doors"],
    keyFeatures: ["7-inch Touchscreen", "Auto AC", "Cruise Control", "Connected Car Tech", "Cooled Glovebox"],
    safetyFeatures: ["Dual Airbags", "ABS with EBD", "Brake Sway Control", "Reverse Parking Camera", "ISOFIX"],
    ncapRating: "5 Stars",
    pros: ["5-star safety", "SUV-like stance", "Spacious cabin", "Great visibility", "Robust build"],
    cons: ["Engine lacks punch on highways", "AMT is slow", "Three-cylinder engine vibration", "Boot space is average"],
    bestFor: "City dwellers who want SUV styling and high safety in a compact size.",
    awards: ["Micro SUV of the Year"],
    standoutFeature: {
      title: "Rugged SUV Stance",
      description: "Offers high ground clearance and commanding seating position in a compact, city-friendly size.",
      icon: "Maximize"
    },
    reviews: [
      { user: "Aditya N.", rating: 5, comment: "Feels very solid and safe. The high seating position is great for city traffic." },
      { user: "Riya K.", rating: 4, comment: "Good car, but the engine feels a bit underpowered on the highway." }
    ]
  },
  {
    id: "virtus",
    name: "Volkswagen Virtus",
    brand: "Volkswagen",
    priceRange: "11.56 - 19.41 Lakh",
    budgetCategory: ["8-12 lakh", "12-18 lakh", "18-25 lakh"],
    fuelType: ["Petrol"],
    carType: "Sedan",
    mileagePriority: ["Performance", "Balanced"],
    safetyPriority: "High Safety",
    transmission: ["Manual", "Automatic"],
    primaryUsage: ["Highway Driving", "City Driving", "Family Use"],
    seatingCapacity: ["5 Seater"],
    drivingStyle: ["Performance", "Comfort"],
    images: [
      "https://spn-sta.spinny.com/blog/20220308152631/VW-Virtus-launch.jpg"
    ],
    overview: "The Volkswagen Virtus is a premium mid-size sedan that offers thrilling performance, elegant design, and top-notch safety.",
    priceDetails: "Starts at ₹11.56 Lakh and goes up to ₹19.41 Lakh (Ex-showroom).",
    warranty: "4 Years / 100,000 km",
    engine: {
      topSpeed: "200 km/h",
      zeroToHundred: "9.0 sec",
      power: "113 - 148 bhp",
      torque: "178 - 250 Nm"
    },
    dimensions: {
      length: "4561 mm",
      width: "1752 mm",
      height: "1507 mm",
      wheelbase: "2651 mm",
      bootSpace: "521 Liters",
      groundClearance: "179 mm"
    },
    interiorDescription: "Clean and sophisticated cabin with a 10-inch touchscreen, digital cockpit, and premium fit and finish.",
    exteriorDescription: "Timeless VW design with sharp lines, LED headlamps with DRLs, and a sporty GT line variant.",
    interiorFeatures: ["10-inch Play Infotainment", "8-inch Digital Cockpit", "Ventilated Front Seats", "Electric Sunroof", "Red Ambient Lighting (GT)"],
    exteriorFeatures: ["Signature VW Front Grille", "LED Headlamps with DRLs", "16-inch Razor Alloy Wheels", "Chrome Wing Mirrors", "Sporty GT Badging"],
    keyFeatures: ["10-inch Touchscreen", "Ventilated Front Seats", "Electric Sunroof", "Digital Cockpit", "Wireless Charging"],
    safetyFeatures: ["Up to 6 Airbags", "ESC", "Multi-collision Brakes", "Hill Hold Control", "TPMS"],
    ncapRating: "5 Stars",
    pros: ["Brilliant TSI engines", "Excellent driving dynamics", "5-star safety", "Timeless design", "Large boot space"],
    cons: ["Interior plastics could be better", "DSG gearbox reliability concerns", "Low ground clearance for a sedan", "Expensive maintenance"],
    bestFor: "Driving enthusiasts who want a safe, stylish, and fun-to-drive sedan.",
    awards: ["Performance Sedan of the Year"],
    standoutFeature: {
      title: "TSI Performance",
      description: "The turbocharged stratified injection engine delivers class-leading torque and a thrilling driving experience.",
      icon: "Wind"
    },
    reviews: [
      { user: "Varun J.", rating: 5, comment: "The 1.5 TSI is a rocket. Handles beautifully on the highway." },
      { user: "Shruti A.", rating: 4, comment: "Love the design and performance, but the AC takes a while to cool the cabin." }
    ]
  },
  {
    id: "elevate",
    name: "Honda Elevate",
    brand: "Honda",
    priceRange: "11.58 - 16.20 Lakh",
    budgetCategory: ["8-12 lakh", "12-18 lakh"],
    fuelType: ["Petrol"],
    carType: "SUV",
    mileagePriority: ["Balanced", "High Mileage"],
    safetyPriority: "High Safety",
    transmission: ["Manual", "Automatic"],
    primaryUsage: ["City Driving", "Family Use", "Highway Driving"],
    seatingCapacity: ["5 Seater"],
    drivingStyle: ["Comfort", "Balanced"],
    images: [
      "https://imgd.aeplcdn.com/370x208/n/cw/ec/195737/elevate-exterior-right-front-three-quarter.jpeg?isig=0&wm=1&q=80"
    ],
    overview: "The Honda Elevate is a practical and comfortable mid-size SUV that brings Honda's reliability to the popular SUV segment.",
    priceDetails: "Starts at ₹11.58 Lakh and goes up to ₹16.20 Lakh (Ex-showroom).",
    warranty: "3 Years / Unlimited km",
    engine: {
      topSpeed: "180 km/h",
      zeroToHundred: "11.0 sec",
      power: "119 bhp",
      torque: "145 Nm"
    },
    dimensions: {
      length: "4312 mm",
      width: "1790 mm",
      height: "1650 mm",
      wheelbase: "2650 mm",
      bootSpace: "458 Liters",
      groundClearance: "220 mm"
    },
    interiorDescription: "Spacious and airy cabin with a clean dashboard layout, a 10.25-inch touchscreen, and comfortable seating.",
    exteriorDescription: "Bold front grille, sleek LED headlamps, and a boxy, upright SUV stance.",
    interiorFeatures: ["10.25-inch HD Touchscreen", "Brown Leatherette Upholstery", "Electric Sunroof", "Wireless Smartphone Integration", "Rear AC Vents"],
    exteriorFeatures: ["Bold Front Grille", "LED Projector Headlamps", "17-inch Dual-Tone Alloys", "LED Taillamps", "Silver Roof Rails"],
    keyFeatures: ["10.25-inch Touchscreen", "Electric Sunroof", "Wireless Charging", "LaneWatch Camera", "Honda Connect"],
    safetyFeatures: ["6 Airbags", "Honda Sensing (ADAS)", "VSA", "Hill Start Assist", "Rear Parking Camera"],
    ncapRating: "Not Rated Yet",
    pros: ["Spacious cabin", "Reliable i-VTEC engine", "Class-leading ground clearance", "Great visibility", "Comfortable suspension"],
    cons: ["Missing some premium features (e.g., ventilated seats)", "No diesel or hybrid option", "Engine can be loud when pushed", "Infotainment is basic compared to rivals"],
    bestFor: "Families looking for a reliable, spacious, and comfortable no-nonsense SUV.",
    awards: ["Upcoming SUV of the Year"],
    standoutFeature: {
      title: "220mm Ground Clearance",
      description: "Class-leading ground clearance that allows it to tackle the toughest Indian roads with ease.",
      icon: "ArrowUpCircle"
    },
    reviews: [
      { user: "Nikhil C.", rating: 5, comment: "Very practical and comfortable. The ground clearance is a boon on bad roads." },
      { user: "Ananya G.", rating: 4, comment: "Good car, but lacks some features that competitors offer at this price." }
    ]
  }
];
