"use client";

import Image from "next/image";
import { useState } from "react";
import { 
  FiChevronUp, 
  FiChevronDown, 
  FiMinus, 
  FiPlus, 
  FiShoppingCart, 
  FiCheckCircle,
  FiHeart,
  FiArrowRight
} from "react-icons/fi";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import { 
  MdOutlineShoppingBag, 
  MdOutlineLocalShipping, 
  MdOutlineSavings, 
  MdOutlineDiscount, 
  MdOutlineHeadsetMic 
} from "react-icons/md";
import { motion } from "framer-motion";

// ডেমো গ্যালারি ইমেজেস
const galleryImages = [
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop", // Main Blue Sofa
  "https://i.ibb.co.com/DggJqRqR/Orthopedic-mattress-png.webp", 
  "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=600&h=600&fit=crop"
];

// ডেমো কালারস
const colors = ["#8FB0D3", "#1F2937", "#5D4037"];

// Related Products Data
const relatedProducts = [
  { id: 1, name: "Rustic Elegance Jug", price: 105.00, colors: "+1 colors", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&h=400&fit=crop" },
  { id: 2, name: "Knitted bar stool with wooden legs", price: 105.00, colors: "+1 colors", image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=400&fit=crop" },
  { id: 3, name: "Wooden 2-Drawer Nightstand", price: 105.00, colors: "+1 colors", image: "https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=400&h=400&fit=crop" },
  { id: 4, name: "Classic Wooden Dining Chair", price: 105.00, colors: "+1 colors", image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop" },
];

// Framer Motion Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: "easeOut" } 
  },
};

export default function ProductDetails() {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeColor, setActiveColor] = useState(0);
  const [activeTab, setActiveTab] = useState("Specification");

  return (
    <div className="max-w-11/12 mx-auto px-4 py-10 font-sans text-gray-800">
      
      {/* ================= TOP SECTION: Product Info & Gallery ================= */}
      <motion.div 
        variants={containerVariants} 
        initial="hidden" 
        animate="visible" 
        className="flex flex-col lg:flex-row gap-10"
      >
        
        {/* Left: Image Gallery */}
        <motion.div variants={itemVariants} className="flex flex-col-reverse md:flex-row gap-4 lg:w-[55%]">
          {/* Thumbnails */}
          <div className="flex md:flex-col gap-3 justify-center items-center">
            <button className="hidden md:flex p-2 bg-gray-50 rounded hover:bg-gray-100 text-gray-500">
              <FiChevronUp />
            </button>
            
            {galleryImages.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveImage(idx)}
                className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                  activeImage === idx ? "border-blue-400" : "border-transparent bg-[#F6F7F9]"
                }`}
              >
                <Image src={img} alt={`Thumb ${idx}`} fill className="object-cover mix-blend-multiply p-2" unoptimized />
              </button>
            ))}

            <button className="hidden md:flex p-2 bg-gray-50 rounded hover:bg-gray-100 text-gray-500">
              <FiChevronDown />
            </button>
          </div>

          {/* Main Image */}
          <div className="relative flex-1 bg-[#F8F9FB] rounded-xl flex items-center justify-center p-8 aspect-[4/3] md:aspect-auto">
            <span className="absolute top-5 right-5 bg-gray-800 text-white text-[10px] font-bold px-3 py-1.5 rounded-md z-10">
              -15% off
            </span>
            <div className="relative w-full sm:h-[420px] min-h-[300px]">
              <Image 
                src={galleryImages[activeImage]} 
                alt="Main Product" 
                fill 
                className="object-contain mix-blend-multiply"
                unoptimized
              />
            </div>
          </div>
        </motion.div>

        {/* Right: Product Details */}
        <motion.div variants={itemVariants} className="lg:w-[45%] flex flex-col justify-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Regal 2 Seater Sofa Bed
          </h1>
          
          <ul className="list-disc list-inside text-[13px] text-gray-500 space-y-1 mb-6">
            <li>This Exquisite Mix Is Crafted To Satisfy Your Taste.</li>
            <li>It's chesterfield design is both modern and comfortable.</li>
            <li>The velvet fabric is both comfortable and stylish.</li>
          </ul>

          <div className="flex items-end gap-3 mb-2">
            <span className="text-2xl font-bold text-gray-900">$649.00</span>
            <span className="text-sm text-gray-400 line-through mb-1">$1000</span>
          </div>

          <div className="flex items-center gap-2 mb-8">
            <div className="flex text-yellow-400 text-sm">
              <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStarHalfAlt />
            </div>
            <span className="text-xs text-gray-500">(2 reviews)</span>
          </div>

          {/* Color Family */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-semibold text-gray-700 w-20">Color Family :</span>
            <div className="flex gap-3">
              {colors.map((color, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveColor(idx)}
                  className={`w-6 h-6 rounded-full border border-gray-200 ${activeColor === idx ? 'ring-2 ring-offset-2 ring-blue-400' : ''}`}
                  style={{ backgroundColor: color }}
                ></button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-8">
            <span className="text-sm font-semibold text-gray-700 w-20">Quantity :</span>
            <div className="flex items-center border border-gray-200 rounded-md">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-1.5 text-gray-500 hover:bg-gray-50 transition-colors"
              >
                <FiMinus />
              </button>
              <input 
                type="number" 
                value={quantity} 
                readOnly 
                className="w-10 text-center text-sm font-medium border-x border-gray-200 py-1.5 outline-none bg-transparent"
              />
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-1.5 text-gray-500 hover:bg-gray-50 transition-colors"
              >
                <FiPlus />
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mb-8">
            <button className="flex-1 flex items-center justify-center gap-2 bg-[#F6F7F9] text-gray-800 font-medium py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors text-sm">
              <FiShoppingCart className="text-lg" /> Add To Cart
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 bg-[#2E6BFA] text-white font-medium py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors text-sm shadow-md shadow-blue-500/20">
              <MdOutlineShoppingBag className="text-lg" /> Buy Now
            </button>
          </div>

          {/* Shipping Info */}
          <div className="space-y-2 text-[12px] text-gray-500">
            <p className="flex items-center gap-2">
              <FiCheckCircle className="text-gray-400" />
              <span className="font-semibold text-gray-700">Estimated Delivery :</span> Up to 4 business days
            </p>
            <p className="flex items-center gap-2">
              <FiCheckCircle className="text-gray-400" />
              <span className="font-semibold text-gray-700">Free Shipping & Returns :</span> On all orders over $200
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* ================= MIDDLE SECTION: Tabs & Details ================= */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, amount: 0.1 }} 
        transition={{ duration: 0.5 }}
        className="mt-20"
      >
        <h3 className="text-lg font-bold text-gray-800 mb-6">Products Description</h3>
        
        {/* Tab Header */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-100 pb-2">
          {["Specification", "Description", "Reviews", "Product Image"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 text-[13px] font-medium rounded-md border transition-all ${
                activeTab === tab 
                ? "bg-gray-900 text-white border-gray-900 shadow-sm" 
                : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content (Specification) */}
        {activeTab === "Specification" && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 0.3 }}
            className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden"
          >
            <div className="bg-[#F8F9FB] px-5 py-3 font-semibold text-gray-800 border-b border-gray-100 text-xs tracking-wide">
              General Information
            </div>
            <div className="flex flex-col">
              {[
                { label: "BRAND", value: "Rota Donna Exclusives" },
                { label: "MANUFACTURER", value: "Sofy Lab" },
                { label: "MATERIAL", value: "Eco-friendly Velvet Fabric" },
                { label: "NUMBER OF SEATS", value: "2 Seats" },
                { label: "OTHER FUNCTION", value: "Bed" },
                { label: "COLOR", value: "Multicolor" },
                { label: "PRODUCT TYPE", value: "2 Seater Sofa Bed" },
                { label: "SOFA CARE", value: "Wipe with Soft Cloth" },
              ].map((item, index) => (
                <div key={index} className="flex border-b border-gray-100 px-5 py-3.5 hover:bg-gray-50 transition-colors">
                  <div className="w-1/3 text-xs text-gray-400 tracking-wider font-medium">{item.label}</div>
                  <div className="w-12 text-gray-400">:</div>
                  <div className="flex-1 text-[13px] text-gray-700 font-medium">{item.value}</div>
                </div>
              ))}
            </div>

            <div className="bg-[#F8F9FB] px-5 py-3 font-semibold text-gray-800 border-b border-gray-100 text-xs tracking-wide mt-2">
              General Information
            </div>
            <div className="flex flex-col">
              {[
                { label: "HEIGHT", value: "72 cm" },
                { label: "WIDTH", value: "194 cm" },
                { label: "DEPTH", value: "90 cm" },
              ].map((item, index) => (
                <div key={index} className="flex border-b border-gray-100 px-5 py-3.5 hover:bg-gray-50 transition-colors last:border-0">
                  <div className="w-1/3 text-xs text-gray-400 tracking-wider font-medium">{item.label}</div>
                  <div className="w-12 text-gray-400">:</div>
                  <div className="flex-1 text-[13px] text-gray-700 font-medium">{item.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* ================= BOTTOM SECTION: Related Products ================= */}
      <div className="mt-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.5 }}
          className="flex items-center justify-between mb-8"
        >
          <h2 className="text-xl font-bold text-gray-900">Related Products</h2>
          <button className="flex items-center gap-2 text-sm font-medium text-gray-600 border border-gray-200 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            See more <FiArrowRight />
          </button>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {relatedProducts.map((product) => (
            <motion.div variants={itemVariants} key={product.id} className="group cursor-pointer">
              {/* Product Image Box */}
              <div className="relative bg-[#F6F7F9] rounded-xl p-6 aspect-square flex items-center justify-center mb-4 transition-all hover:bg-gray-100">
                <button className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors z-10">
                  <FiHeart className="text-xl" />
                </button>
                <div className="relative w-full h-[260px] md:h-[280px] lg:h-[230px]">
                  <Image 
                    src={product.image} 
                    alt={product.name}
                    fill
                    className="object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />
                </div>
              </div>
              {/* Product Info */}
              <div>
                <h3 className="text-[13px] font-medium text-gray-800 truncate mb-1">
                  {product.name}
                </h3>
                <div className="font-bold text-gray-900 text-sm">
                  ${product.price.toFixed(2)}
                </div>
                <span className="text-[11px] text-gray-400 mt-1 block">
                  {product.colors}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ================= FOOTER FEATURES SECTION ================= */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-20 pt-10 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        
        <motion.div variants={itemVariants} className="flex items-start gap-4">
          <MdOutlineLocalShipping className="text-3xl text-gray-700 flex-shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-1">Worldwide Shipping</h4>
            <p className="text-xs text-gray-500">For all Orders Over $100</p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex items-start gap-4">
          <MdOutlineSavings className="text-3xl text-gray-700 flex-shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-1">Money Back Guarantee</h4>
            <p className="text-xs text-gray-500">Guarantee With In 30 Days</p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex items-start gap-4">
          <MdOutlineDiscount className="text-3xl text-gray-700 flex-shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-1">Offers And Discounts</h4>
            <p className="text-xs text-gray-500">Back Returns In 7 Days</p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex items-start gap-4">
          <MdOutlineHeadsetMic className="text-3xl text-gray-700 flex-shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-1">24/7 Support Services</h4>
            <p className="text-xs text-gray-500">Contact us Anytime</p>
          </div>
        </motion.div>

      </motion.div>

    </div>
  );
}