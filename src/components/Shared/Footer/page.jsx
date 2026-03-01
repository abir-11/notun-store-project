"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FiChevronDown } from "react-icons/fi";
import { RiAsterisk } from "react-icons/ri"; // লোগোর আইকনের জন্য ডেমো
import footer from "../../../assets/Screenshot 2026-03-02 004757.png"
import { 
  FaCcVisa, 
  FaCcMastercard, 
  FaPaypal, 
  FaGooglePay, 
  FaApplePay 
} from "react-icons/fa";
import Image from "next/image";

// Framer Motion Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

export default function Footer() {
  return (
    <footer className="bg-[#222834] text-white pt-16 pb-8 font-sans">
      <motion.div
        className="max-w-11/12 mx-auto px-4 lg:px-0"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* ================= TOP GRID SECTION ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          
          {/* Column 1: Logo & Contact (Takes 4 columns on large screens) */}
          <motion.div variants={itemVariants} className="lg:col-span-3">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-6 cursor-pointer">
              <Image 
                              src={footer} 
                              alt="Notun Store Logo" 
                              width={150}
                              height={40}
                              className="object-contain hover:scale-105 text-4xl transition-transform"
                              // যদি ইমেজ লোড হতে সমস্যা হয়, তাহলে নিচের fallback টেক্সট দেখাতে পারেন
                              // placeholder="blur" (যদি লোকাল ইমেজ হয়)
                            />
            </div>
            
            <p className="text-[13px] text-gray-400 mb-4">
              Got question? Contact us 24/7
            </p>
            
            {/* Dropdown Button */}
            <button className="flex items-center justify-between w-[220px] bg-[#2C3443] hover:bg-[#343c4d] text-gray-300 text-[13px] px-4 py-3 rounded-lg transition-colors">
              Help and consultation
              <FiChevronDown className="text-lg text-gray-400" />
            </button>
          </motion.div>

          {/* Column 2: Company */}
          <motion.div variants={itemVariants} className="lg:col-span-3 lg:ml-auto">
            <h3 className="text-[15px] font-semibold text-white mb-6">Company</h3>
            <ul className="flex flex-col gap-3.5 text-[13px] text-gray-400">
              <li><Link href="#" className="hover:text-white transition-colors">About company</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Our team</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">News</Link></li>
            </ul>
          </motion.div>

          {/* Column 3: Account */}
          <motion.div variants={itemVariants} className="lg:col-span-3 lg:ml-auto">
            <h3 className="text-[15px] font-semibold text-white mb-6">Account</h3>
            <ul className="flex flex-col gap-3.5 text-[13px] text-gray-400">
              <li><Link href="#" className="hover:text-white transition-colors">Your account</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Shipping rates & policies</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Refunds & replacements</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Delivery info</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Order tracking</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Taxes & fees</Link></li>
            </ul>
          </motion.div>

          {/* Column 4: Customer Service */}
          <motion.div variants={itemVariants} className="lg:col-span-3 lg:ml-auto">
            <h3 className="text-[15px] font-semibold text-white mb-6">Customer service</h3>
            <ul className="flex flex-col gap-3.5 text-[13px] text-gray-400">
              <li><Link href="#" className="hover:text-white transition-colors">Payment methods</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Money back guarantee</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Product returns</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Support center</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Shipping</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Term and conditions</Link></li>
            </ul>
          </motion.div>

        </div>

        {/* ================= CATEGORIES SECTION ================= */}
        <motion.div variants={itemVariants} className="mb-10 pt-4">
          <ul className="flex flex-wrap items-center gap-3 text-[13px] text-gray-400">
            <li><Link href="#" className="hover:text-white transition-colors">Bedroom</Link></li>
            <li className="text-gray-600">/</li>
            <li><Link href="#" className="hover:text-white transition-colors">Living room</Link></li>
            <li className="text-gray-600">/</li>
            <li><Link href="#" className="hover:text-white transition-colors">Bathroom</Link></li>
            <li className="text-gray-600">/</li>
            <li><Link href="#" className="hover:text-white transition-colors">Decoration</Link></li>
            <li className="text-gray-600">/</li>
            <li><Link href="#" className="hover:text-white transition-colors">Office</Link></li>
            <li className="text-gray-600">/</li>
            <li><Link href="#" className="hover:text-white transition-colors">Kitchen</Link></li>
          </ul>
        </motion.div>

        {/* ================= DIVIDER ================= */}
        <motion.div variants={itemVariants} className="w-full h-[1px] bg-gray-700/50 mb-6"></motion.div>

        {/* ================= BOTTOM BAR ================= */}
        <motion.div 
          variants={itemVariants} 
          className="flex flex-col md:flex-row justify-between items-center gap-4"
        >
          {/* Copyright text */}
          <p className="text-[12px] text-gray-400">
            © All rights reserved. Made by <span className="text-gray-300">Notun Store</span>
          </p>

          {/* Payment Icons */}
          <div className="flex items-center gap-4 sm:gap-10 text-2xl sm:text-3xl text-gray-300">
            <FaCcVisa className="hover:text-white cursor-pointer transition-colors" />
            <FaCcMastercard className="hover:text-white cursor-pointer transition-colors" />
            <FaPaypal className="hover:text-white cursor-pointer transition-colors" />
            <FaGooglePay className="text-3xl hover:text-white cursor-pointer transition-colors" />
            <FaApplePay className="text-3xl hover:text-white cursor-pointer transition-colors" />
          </div>
        </motion.div>

      </motion.div>
    </footer>
  );
}