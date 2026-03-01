"use client";

import Image from "next/image";
import { useState } from "react";
import { FiHeart, FiShoppingCart, FiBox } from "react-icons/fi";
import { MdOutlineEco, MdOutlineWeekend } from "react-icons/md";
import { motion } from "framer-motion";

// ডেমো প্রোডাক্ট ডেটা
const highlightsData = [
  {
    id: 1,
    type: "regular",
    name: "Teak Wooden Divan",
    price: 350.00,
    colors: "+1 colors",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=400&fit=crop", // Gray Sofa
    badge: null,
  },
  {
    id: 2,
    type: "regular",
    name: "Knitted bag with a wooden handle",
    price: 105.00,
    colors: "+1 colors",
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop", // Chair
    badge: null,
  },
  {
    id: 3,
    type: "regular",
    name: "Knitted bag with a wooden handle",
    price: 105.00,
    colors: "+1 colors",
    image: "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=400&h=400&fit=crop", // Nightstand
    badge: null,
  },
  {
    id: 4,
    type: "regular",
    name: "Knitted bag with a wooden handle",
    price: 105.00,
    colors: "+1 colors",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=400&fit=crop", // Bar stool
    badge: "-15%",
    hasCart: true,
  },
  {
    id: 5,
    type: "promo",
    subtitle: "Sweatshirts",
    title: "Colors for your mood",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=400&fit=crop", // Green Long Sofa
    colSpan: "col-span-1 md:col-span-2",
  },
  {
    id: 6,
    type: "regular",
    name: "Sneakers with a massive sole",
    price: 86.50,
    colors: "+1 colors",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&h=400&fit=crop&q=80", // Round Table
    badge: "-15%",
    hasShopBtn: true,
  },
  {
    id: 7,
    type: "regular",
    name: "Rustic Elegance Jug",
    price: 27.00,
    colors: "+3 colors",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=400&fit=crop", // Jug
    badge: null,
  }
];

const tabs = ["Best sellers", "New arrivals", "Sale items", "Top rated"];

// Framer Motion Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // আইটেমগুলো একটু পরপর আসবে
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
};

export default function WeeklyHighlights() {
  const [activeTab, setActiveTab] = useState("Best sellers");

  return (
    <div className="max-w-11/12 mx-auto px-4 pb-16 font-sans text-gray-900">
      
      {/* ================= HEADER & TABS ================= */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl md:text-[28px] font-bold text-center mb-6">
          This week's highlights
        </h2>
        
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 text-[13px] font-medium rounded-full border transition-all ${
                activeTab === tab 
                  ? "border-gray-800 text-gray-900 bg-white" 
                  : "border-gray-200 text-gray-500 hover:border-gray-300 bg-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </motion.div>

      {/* ================= PRODUCT GRID ================= */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
      >
        {highlightsData.map((item) => {
          
          // ---- Promo Card (Large 2-column card) ----
          if (item.type === "promo") {
            return (
              <motion.div variants={itemVariants} key={item.id} className={`${item.colSpan} relative bg-[#F6F7F9] rounded-xl flex flex-col items-center justify-between p-8 pt-10 group overflow-hidden`}>
                <div className="text-center z-10">
                  <p className="text-[11px] text-gray-500 font-medium mb-1 uppercase tracking-wider">{item.subtitle}</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">{item.title}</h3>
                </div>
                
                <div className="relative w-full h-[220px] md:h-[260px] flex items-center justify-center z-0 mb-6 transition-transform duration-500 group-hover:scale-105">
                  <Image 
                    src={item.image} 
                    alt={item.title} 
                    fill 
                    className="object-contain mix-blend-multiply" 
                    unoptimized 
                  />
                </div>

                <button className="bg-[#1F2937] text-white text-xs font-semibold px-8 py-3 rounded-lg hover:bg-black transition-colors z-10">
                  Shop now
                </button>
              </motion.div>
            );
          }

          // ---- Regular Product Card ----
          return (
            <motion.div variants={itemVariants} key={item.id} className="group cursor-pointer flex flex-col">
              <div className="relative bg-[#F6F7F9] rounded-xl flex items-center justify-center p-6 aspect-[4/4.5] mb-4 overflow-hidden">
                
                {/* Badges & Icons */}
                {item.badge && (
                  <span className="absolute top-4 left-4 bg-[#FF4D4F] text-white text-[10px] font-bold px-2 py-1 rounded z-10">
                    {item.badge}
                  </span>
                )}
                <button className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors z-10 bg-white/50 p-1.5 rounded-full hover:bg-white">
                  <FiHeart className="text-[15px]" />
                </button>

                {/* Product Image */}
                <div className="relative w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill 
                    className="object-contain mix-blend-multiply p-4" 
                    unoptimized 
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="relative">
                <h3 className="text-[12px] font-medium text-gray-700 truncate mb-1 pr-10">
                  {item.name}
                </h3>
                <div className="font-bold text-gray-900 text-[14px]">
                  ${item.price.toFixed(2)}
                </div>
                <span className="text-[11px] text-gray-400 mt-0.5 block">
                  {item.colors}
                </span>

                {/* Cart Icon / Shop Now Button */}
                {item.hasCart && (
                  <button className="absolute bottom-1 right-0 p-2 bg-gray-100 rounded-md hover:bg-gray-200 text-gray-600 transition-colors">
                    <FiShoppingCart size={14} />
                  </button>
                )}
                {item.hasShopBtn && (
                  <button className="mt-3 bg-[#1F2937] text-white text-[11px] font-semibold px-6 py-2.5 rounded hover:bg-black transition-colors w-max">
                    Shop now
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* ================= FEATURES SECTION ================= */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 pt-10 border-t-2 border-gray-100/50"
      >
        
        {/* Feature 1 */}
        <motion.div variants={itemVariants} className="flex flex-col items-center text-center px-4">
          <div className="mb-4 text-gray-800">
            <MdOutlineEco className="text-[40px] font-light" />
          </div>
          <h4 className="text-[15px] font-bold text-gray-900 mb-2">Eco-friendly</h4>
          <p className="text-[12px] text-gray-500 leading-relaxed max-w-[280px]">
            Decorate your space with eco-friendly furniture with low VOCs, environmentally friendly materials and safe coatings.
          </p>
        </motion.div>

        {/* Feature 2 */}
        <motion.div variants={itemVariants} className="flex flex-col items-center text-center px-4">
          <div className="mb-4 text-gray-800">
            {/* Custom SVG to match the cabinet icon from image */}
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="4" width="16" height="12" rx="2" />
              <line x1="4" y1="10" x2="20" y2="10" />
              <line x1="10" y1="7" x2="14" y2="7" />
              <line x1="10" y1="13" x2="14" y2="13" />
              <path d="M7 16v4" />
              <path d="M17 16v4" />
            </svg>
          </div>
          <h4 className="text-[15px] font-bold text-gray-900 mb-2">Unbeatable quality</h4>
          <p className="text-[12px] text-gray-500 leading-relaxed max-w-[280px]">
            We choose raw materials from the best manufacturers, so our furniture and decor are of the highest quality at the best prices.
          </p>
        </motion.div>

        {/* Feature 3 */}
        <motion.div variants={itemVariants} className="flex flex-col items-center text-center px-4">
          <div className="mb-4 text-gray-800">
            <FiBox className="text-[40px] stroke-1" />
          </div>
          <h4 className="text-[15px] font-bold text-gray-900 mb-2">Delivery to your door</h4>
          <p className="text-[12px] text-gray-500 leading-relaxed max-w-[280px]">
            We will deliver to your door anywhere in the world. If you're not 100% satisfied, let us know within 30 days and we'll solve the problem.
          </p>
        </motion.div>

      </motion.div>

    </div>
  );
}