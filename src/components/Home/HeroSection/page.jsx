"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// আপনার লোকাল ইমেজ ইমপোর্ট
import card1 from "../../../assets/Category Card Fashion.png";
import card2 from "../../../assets/Category Card Fashion (1).png";
import card from "../../../assets/Banner.png";

export default function HeroSection() {
  // Framer Motion Variants
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.section 
      // প্যাডিং ও স্পেসিং মোবাইলে একটু কম এবং বড় স্ক্রিনে বেশি রাখার জন্য রেস্পন্সিভ ক্লাস দেওয়া হয়েছে
      className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-4 md:space-y-6 font-sans"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* ---------------- Top Big Banner ---------------- */}
      <motion.div 
        variants={itemVariants}
        // মোবাইলে বর্ডার রেডিয়াস একটু কম (2xl) এবং ট্যাবলেটে বেশি (3xl)
        className="relative w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-sm"
      >
        <Image 
          src={card} 
          alt="Main Banner" 
          // 💡 ম্যাজিক এখানেই! ডিভাইসের সাইজ অনুযায়ী হাইট চেঞ্জ হবে
          className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[600px] object-cover object-center" 
          priority
        />
      </motion.div>

      {/* ---------------- Bottom Two Banners ---------------- */}
      {/* মোবাইলে ১ কলাম, ল্যাপটপে ৩ কলামের গ্রিড */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        
        {/* Bottom Left: Lines Metal Painting (Spans 2 cols on lg) */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-2 relative rounded-2xl md:rounded-3xl overflow-hidden shadow-sm"
        >
          <Image 
            src={card1} 
            alt="Lines Metal Painting" 
            // রেস্পন্সিভ হাইট
            className="w-full h-[200px] sm:h-[250px] lg:h-[300px] object-cover object-center" 
            priority
          />
        </motion.div>

        {/* Bottom Right: Wooden Floor Lamp */}
        <motion.div 
          variants={itemVariants}
          className="lg:col-span-1 relative rounded-2xl md:rounded-3xl overflow-hidden shadow-sm"
        >
          <Image 
            src={card2} 
            alt="Wooden Floor Lamp" 
            // রেস্পন্সিভ হাইট
            className="w-full h-[200px] sm:h-[250px] lg:h-[300px] object-cover object-center" 
            priority
          />
        </motion.div>

      </div>
    </motion.section>
  );
}