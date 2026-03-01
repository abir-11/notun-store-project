"use client";

import Image from "next/image";
import { useState, useMemo } from "react";
import { FiHeart, FiGrid, FiList, FiMenu, FiHome, FiCoffee, FiTv, FiMoon, FiBox, FiChevronUp } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

// ১. আপনার দেওয়া ডেটা
const bedroomData = [
  { id: "BR-001", name: "Queen Size Platform Bed", price: 450.00, discount: "25%", colorOptions: ["White", "Espresso"], images: ["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=400&fit=crop"], category: "Bedroom" },
  { id: "BR-002", name: "Orthopedic Mattress", price: 320.00, colorOptions: ["White"], images: ["https://i.ibb.co.com/DggJqRqR/Orthopedic-mattress-png.webp"], category: "Bedroom" },
  { id: "BR-003", name: "2-Drawer Nightstand", price: 89.00, colorOptions: ["Black", "White", "Oak"], images: ["https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400&h=400&fit=crop"], category: "Bedroom" },
  { id: "BR-004", name: "Sliding Door Wardrobe", price: 550.00, colorOptions: ["Matte White", "Dark Brown"], images: ["https://i.ibb.co.com/sdv87vfR/image.jpg"], category: "Bedroom" },
  { id: "BR-005", name: "Vanity Dressing Table", price: 210.00, colorOptions: ["White", "Pink"], images: ["https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=400&h=400&fit=crop"], category: "Bedroom" }
];

const kitchenData = [
  { id: "KT-001", name: "4-Seater Dining Table", price: 380.00, colorOptions: ["Natural", "Cherry"], images: ["https://i.ibb.co.com/nMwNdfmg/Fairmont-117-and-Danville-104.webp"], category: "Kitchen" },
  { id: "KT-002", name: "Rolling Kitchen Cart", price: 150.00, colorOptions: ["Bamboo"], images: ["https://i.ibb.co.com/LXQw9tRG/0d7314b1-0ca3-410a-b345-6d751f6d2ec7-50823721fd0f05e727576b5d03e11ccc.webp"], category: "Kitchen" },
  { id: "KT-003", name: "Adjustable Bar Stools", price: 120.00, colorOptions: ["Black", "Red", "White"], images: ["https://i.ibb.co.com/0VcknwNL/81-IEypw-SL3-L-AC-UF894-1000-QL80.jpg"], category: "Kitchen" },
  { id: "KT-004", name: "Microwave Oven Stand", price: 45.00, discount: "25%", colorOptions: ["Black", "White"], images: ["https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=400&h=400&fit=crop"], category: "Kitchen" },
  { id: "KT-005", name: "Wall Mounted Spice Rack", price: 25.00, colorOptions: ["Silver", "Black"], images: ["https://i.ibb.co.com/Y7jYSvwx/diy-spice-rack-101.jpg"], category: "Kitchen" }
];

const livingRoomData = [
  { id: "LR-001", name: "Regal 2 Seater Sofa", price: 649.00, colorOptions: ["Blue", "Navy", "Brown"], images: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop"], category: "Living Room" },
  { id: "LR-002", name: "Modern Glass Coffee Table", price: 145.00, discount: "27%", colorOptions: ["Clear", "Black"], images: ["https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=400&h=400&fit=crop"], category: "Living Room" },
  { id: "LR-003", name: "Wooden TV Media Console", price: 299.00, colorOptions: ["Oak", "Walnut"], images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=400&fit=crop"], category: "Living Room" },
  { id: "LR-004", name: "Minimalist Floor Lamp", price: 85.00, colorOptions: ["Silver", "Black"], images: ["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop"], category: "Living Room" },
  { id: "LR-005", name: "Cozy Accent Chair", price: 199.00, discount: "20%", colorOptions: ["Yellow", "Grey"], images: ["https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop"], category: "Living Room" }
];

// সব ডেটা একসাথে করা হলো
const allProducts = [...bedroomData, ...kitchenData, ...livingRoomData];

export default function ShopLayout() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1500 });

  // ডাইনামিক ক্যাটাগরি এবং কাউন্ট জেনারেট করা
  const categories = useMemo(() => {
    const counts = { All: allProducts.length };
    allProducts.forEach((product) => {
      counts[product.category] = (counts[product.category] || 0) + 1;
    });
    return Object.entries(counts).map(([name, count]) => ({ name, count }));
  }, []);

  // ক্যাটাগরির নামের ওপর ভিত্তি করে ডাইনামিক আইকন রিটার্ন করার ফাংশন
  const getCategoryIcon = (categoryName) => {
    switch (categoryName) {
      case "All": return <FiHome />;
      case "Bedroom": return <FiMoon />;
      case "Kitchen": return <FiCoffee />;
      case "Living Room": return <FiTv />;
      default: return <FiBox />; // অজানা ক্যাটাগরির জন্য ডিফল্ট আইকন
    }
  };

  // প্রোডাক্ট ফিল্টারিং লজিক (Category + Price)
  const filteredProducts = allProducts.filter((product) => {
    const matchCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchPrice = product.price >= priceRange.min && product.price <= priceRange.max;
    return matchCategory && matchPrice;
  });

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-8 font-sans flex flex-col md:flex-row gap-8 overflow-hidden">
      
      {/* ================= SIDEBAR (Filters) ================= */}
      <motion.aside 
        initial={{ opacity: 0, x: -30 }} 
        animate={{ opacity: 1, x: 0 }} 
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full md:w-64 flex-shrink-0"
      >
        
        {/* Categories */}
        <div className="mb-10">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Categories</h3>
          <ul className="space-y-2">
            {categories.map((cat) => (
              <li key={cat.name}>
                <button
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all duration-300 ${
                    selectedCategory === cat.name 
                    ? "bg-gray-900 text-white shadow-md font-medium tracking-wide" 
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {/* ডাইনামিক আইকন কল করা হলো */}
                    <span className={`text-lg transition-colors ${selectedCategory === cat.name ? "text-white" : "text-gray-400"}`}>
                      {getCategoryIcon(cat.name)}
                    </span>
                    {cat.name}
                  </span>
                  <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-medium transition-colors ${
                    selectedCategory === cat.name 
                    ? "bg-white/20 text-white" 
                    : "bg-gray-200 text-gray-500"
                  }`}>
                    {cat.count}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Price Filter */}
        <div className="mb-8 border-t border-gray-100 pt-6">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-6">Price</h3>
          
          {/* Custom Dual Range UI */}
          <div className="relative h-1 bg-gray-200 rounded-full mb-6">
            <div 
              className="absolute h-full bg-blue-500 rounded-full transition-all duration-200" 
              style={{ 
                left: `${(priceRange.min / 1500) * 100}%`, 
                right: `${100 - (priceRange.max / 1500) * 100}%` 
              }}
            ></div>
            <input 
              type="range" 
              min="0" max="1500" 
              value={priceRange.min} 
              onChange={(e) => setPriceRange({ ...priceRange, min: Math.min(Number(e.target.value), priceRange.max - 10) })}
              className="absolute w-full -top-1.5 h-4 opacity-0 cursor-pointer pointer-events-auto"
            />
            <input 
              type="range" 
              min="0" max="1500" 
              value={priceRange.max} 
              onChange={(e) => setPriceRange({ ...priceRange, max: Math.max(Number(e.target.value), priceRange.min + 10) })}
              className="absolute w-full -top-1.5 h-4 opacity-0 cursor-pointer pointer-events-auto"
            />
            {/* Visual Thumbs */}
            <div className="absolute w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow -top-1.5 pointer-events-none transition-all duration-200" style={{ left: `calc(${(priceRange.min / 1500) * 100}% - 8px)` }}></div>
            <div className="absolute w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow -top-1.5 pointer-events-none transition-all duration-200" style={{ left: `calc(${(priceRange.max / 1500) * 100}% - 8px)` }}></div>
          </div>

          {/* Min Max Inputs */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 bg-gray-50 border border-gray-100 rounded-lg py-1.5 px-4 text-center text-sm font-medium text-gray-600">
              {priceRange.min}
            </div>
            <span className="text-gray-300">-</span>
            <div className="flex-1 bg-gray-50 border border-gray-100 rounded-lg py-1.5 px-4 text-center text-sm font-medium text-gray-600">
              {priceRange.max}
            </div>
          </div>
        </div>

        {/* Size Filter */}
        <div className="mb-8 border-t border-gray-100 pt-6">
          <div className="flex items-center justify-between mb-4 cursor-pointer">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Size</h3>
            <FiChevronUp className="text-gray-400" />
          </div>
          <ul className="space-y-3">
            {["400 ml", "600 ml", "800 ml"].map((size) => (
              <li key={size} className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500 cursor-pointer" 
                />
                <span className="text-sm font-medium text-gray-600">{size}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Color Filter */}
        <div className="mb-8 border-t border-gray-100 pt-6">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Color</h3>
          <div className="flex flex-wrap gap-2.5">
            {/* Active Color Ex: Light Blue */}
            <button className="w-6 h-6 rounded-full bg-[#8FB0D3] ring-2 ring-offset-1 ring-[#8FB0D3]/40 cursor-pointer"></button>
            <button className="w-6 h-6 rounded-full bg-[#262626] border border-gray-200 cursor-pointer"></button>
            <button className="w-6 h-6 rounded-full bg-[#AFA398] border border-gray-200 cursor-pointer"></button>
            <button className="w-6 h-6 rounded-full bg-[#E4C9B7] border border-gray-200 cursor-pointer"></button>
            <button className="w-6 h-6 rounded-full bg-[#497A76] border border-gray-200 cursor-pointer"></button>
            <button className="w-6 h-6 rounded-full bg-[#B295B4] border border-gray-200 cursor-pointer"></button>
          </div>
        </div>

        {/* Materials Filter */}
        <div className="mb-8 border-t border-gray-100 pt-6">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Materials</h3>
          <ul className="space-y-3">
            {["Plastic", "Silver"].map((material) => (
              <li key={material} className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500 cursor-pointer" 
                />
                <span className="text-sm font-medium text-gray-600">{material}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Brands Filter */}
        <div className="mb-8 border-t border-gray-100 pt-6">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Brands</h3>
          <ul className="space-y-3">
            {["Zara", "H&M", "Celine", "Nike"].map((brand) => (
              <li key={brand} className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 rounded border-gray-300 text-blue-500 focus:ring-blue-500 cursor-pointer" 
                />
                <span className="text-sm font-medium text-gray-600">{brand}</span>
              </li>
            ))}
          </ul>
        </div>

      </motion.aside>

      {/* ================= MAIN CONTENT (Products) ================= */}
      <main className="flex-1">
        
        {/* Header Bar */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
          className="flex flex-wrap items-center justify-between mb-8 gap-4"
        >
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">
            Showing all {filteredProducts.length} results
          </h2>
          
          {/* Grid/List View Toggles */}
          <div className="flex items-center bg-gray-50 rounded-lg p-1 border border-gray-100">
            <button className="p-2 bg-white shadow-sm text-gray-900 rounded-md"><FiGrid /></button>
            <button className="p-2 text-gray-400 hover:text-gray-600"><FiList /></button>
          </div>
        </motion.div>

        {/* Product Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                transition={{ duration: 0.4 }}
                key={product.id} 
                className="group cursor-pointer"
              >
                
                {/* Product Image Box */}
                <div className="relative bg-[#F6F7F9] rounded-2xl p-6 aspect-square flex items-center justify-center mb-4 transition-all hover:bg-gray-100">
                  {/* Discount Badge */}
                  {product.discount && (
                    <span className="absolute top-4 left-4 bg-red-500 text-white text-[11px] font-bold px-2 py-1 rounded z-10">
                      -{product.discount}
                    </span>
                  )}
                  
                  {/* Heart Icon */}
                  <button className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors z-10">
                    <FiHeart className="text-xl" />
                  </button>

                  {/* Product Image */}
                  <div className="relative w-full h-full sm:h-[230px] md:h-[160px]">
                    <Image 
                      src={product.images[0]} 
                      alt={product.name}
                      fill
                      className="object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                      unoptimized
                    />
                  </div>

                  {/* Hover Shop Button */}
                  <button className="absolute bottom-4 left-4 right-4 bg-gray-900 text-white text-sm font-medium py-2.5 rounded-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-10">
                    Shop now
                  </button>
                </div>

                {/* Product Info */}
                <div>
                  <h3 className="text-sm font-medium text-gray-800 truncate mb-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">${product.price.toFixed(2)}</span>
                  </div>
                  {/* Colors count */}
                  <span className="text-xs text-gray-400 mt-1 block">
                    +{product.colorOptions.length} colors
                  </span>
                </div>
                
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        <AnimatePresence>
          {filteredProducts.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="w-full text-center py-20 text-gray-500"
            >
              No products found in this price range.
            </motion.div>
          )}
        </AnimatePresence>

      </main>

    </div>
  );
}