"use client";

import Image from "next/image";
import { FiChevronRight } from "react-icons/fi";
import { motion } from "framer-motion";
import blogImage1 from "../../../assets/633ad6b96007f72004f6ddde48ed3bccd9347a24.jpg";

// ডেমো ব্লগ ডেটা
const blogPosts = [
  {
    id: 1,
    category: "INTERIOR DESIGN",
    title: "Decorate your home for the festive season in 3 easy steps",
    author: "Ava Johnson",
    date: "September 11, 2024",
    image: blogImage1,
    isLarge: true,
  },
  { 
    id: 2,
    category: "INTERIOR DESIGN",
    title: "Transform your living space with these chic interior design tips",
    author: "Ethan Miller",
    date: "September 5, 2024",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop", // Blue sofa
    isLarge: false,
  },
  {
    id: 3,
    category: "FURNITURE",
    title: "Furnishing your space: a guide to choosing the perfect furniture pieces",
    author: "Oliver Harris",
    date: "August 23, 2024",
    image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&h=600&fit=crop", // Brown sofa
    isLarge: false,
  }
];

// Framer Motion Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // একটির পর একটি কার্ড আসার সময়
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
};

export default function BlogAndNews() {
  return (
    <div className="max-w-11/12 mx-auto px-4 pb-16 font-sans text-gray-900">
      
      {/* ================= HEADER SECTION ================= */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center mb-8"
      >
        <h2 className="text-2xl md:text-[28px] font-bold text-gray-900">
          Blog and news
        </h2>
        <a 
          href="#" 
          className="flex items-center gap-1 text-[13px] font-medium text-gray-600 hover:text-gray-900 transition-colors"
        >
          View all <FiChevronRight className="text-lg" />
        </a>
      </motion.div>

      {/* ================= BLOG GRID ================= */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10"
      >
        {blogPosts.map((post) => (
          <motion.div 
            variants={cardVariants}
            key={post.id} 
            className={`flex flex-col group cursor-pointer ${
              post.isLarge ? "md:col-span-2 lg:col-span-2" : "col-span-1"
            }`}
          >
            
            {/* Image Wrapper (Dynamic Height based on isLarge) */}
            <div className={`relative w-full rounded-[20px] overflow-hidden mb-6 ${
              post.isLarge 
                ? "h-[280px] md:h-[350px] lg:h-[400px]" // First image is taller
                : "h-[240px] md:h-[220px] lg:h-[240px]" // Beside images are shorter
            }`}>
              <Image 
                src={post.image} 
                alt={post.title} 
                fill 
                className="object-cover transition-transform duration-500 group-hover:scale-105" 
                unoptimized 
              />
            </div>

            {/* Content Details */}
            <div className="flex flex-col flex-1">
              <p className="text-[10px] md:text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-3">
                {post.category}
              </p>
              
              <h3 className={`font-bold text-gray-900 mb-4 leading-snug transition-colors group-hover:text-[#2E6BFA] ${
                post.isLarge ? "text-lg md:text-[22px] pr-4" : "text-[15px] md:text-[16px]"
              }`}>
                {post.title}
              </h3>
              
              <div className="text-[11px] md:text-[12px] text-gray-400 font-medium mb-6">
                <span>By {post.author}</span>
                <span className="mx-2">|</span>
                <span>{post.date}</span>
              </div>
              
              {/* Button Section */}
              <div className="mt-auto flex items-start">
                <button className={`bg-[#1F2937] text-white text-[12px] font-medium px-6 py-2.5 rounded-lg hover:bg-black ${
                post.isLarge ? "" : "md:mb-40 "
              } transition-colors`}>
                  Read Blog
                </button>
              </div>
            </div>

          </motion.div>
        ))}
      </motion.div>

    </div>
  );
}