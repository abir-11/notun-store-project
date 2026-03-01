"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image"; // Image component from Next.js is better for optimization
import { 
  FiSearch, FiHeart, FiUser, FiShoppingBag, 
  FiSun, FiMenu, FiChevronDown, FiX 
} from "react-icons/fi";

// আপনার ইমেজের পাথটি ঠিক থাকলে এটি কাজ করবে। নাহলে পাথটি চেক করে নেবেন।
import logoImage from "../../../assets/image.png"; 

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // স্ক্রল করলে শ্যাডো অ্যাড করার জন্য একটি ছোট ইফেক্ট (ঐচ্ছিক, তবে প্রফেশনাল লুক দেয়)
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`w-full bg-white sticky top-0 z-50 transition-shadow duration-300 font-sans ${
        isScrolled ? "shadow-md" : ""
      }`}
    >
      {/* ----------------- Top Row (Desktop & Mobile Header) ----------------- */}
      <div className="max-w-11/12 mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Left: Location & Language (Hidden on mobile) */}
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-500 font-medium">
          <button className="flex items-center gap-1 hover:text-gray-900 transition-colors">
            <span className="text-lg">🇺🇸</span> <FiChevronDown />
          </button>
          <button className="flex items-center gap-1 hover:text-gray-900 transition-colors">
            Washington <FiChevronDown />
          </button>
        </div>

        {/* Center: Logo */}
        <Link href="/" className="flex items-center gap-2 z-50">
           {/* লোগো ইমেজ */}
           <div className="relative w-[150px] h-[40px] flex items-center mr-40">
             {/* যদি আসল ইমেজ না থাকে, তাহলে এটি টেক্সট দেখাবে */}
              <Image 
                src={logoImage} 
                alt="Notun Store Logo" 
                width={150}
                height={40}
                className="object-contain hover:scale-105 transition-transform"
                // যদি ইমেজ লোড হতে সমস্যা হয়, তাহলে নিচের fallback টেক্সট দেখাতে পারেন
                // placeholder="blur" (যদি লোকাল ইমেজ হয়)
              />
           </div>
        </Link>

        {/* Right: Icons (Desktop) & Hamburger (Mobile) */}
        <div className="flex items-center gap-5 text-xl text-gray-700">
          <button className="hidden md:flex hover:text-black transition-transform hover:scale-110"><FiSun /></button>
          <button className="hidden md:flex hover:text-black transition-transform hover:scale-110"><FiHeart /></button>
          <button className="hidden md:flex hover:text-black transition-transform hover:scale-110"><FiUser /></button>
          
          <Link href={'/order'} className="relative flex items-center hover:text-black transition-transform hover:scale-110">
            <FiShoppingBag className="text-2xl" />
            <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
              0
            </span>
          </Link>

          {/* Mobile Hamburger Toggle */}
          <button 
            className="md:hidden text-2xl text-gray-800 hover:text-black transition-transform z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* ----------------- Bottom Row (Desktop Navigation) ----------------- */}
      <div className="hidden md:block pb-4">
        <div className="max-w-11/12 mx-auto px-4 flex justify-between items-center text-sm">
          
          {/* Categories Button */}
          <button className="flex items-center gap-2 font-bold text-gray-800 hover:text-gray-600 transition-colors">
            <FiMenu className="text-lg"/> CATEGORIES
          </button>

          {/* Center Links */}
          <nav className="flex gap-8 font-semibold text-gray-500">
            <Link href="/bedroom" className="hover:text-black transition-colors">Bedroom</Link>
            <Link href="/living-room" className="hover:text-black transition-colors">Living room</Link>
            <Link href="/kitchen" className="hover:text-black transition-colors">Kitchen</Link>
            <Link href="/details" className="hover:text-black transition-colors">Details</Link>
            <Link href="/ShopLayout" className="hover:text-red-500 transition-colors">Shop</Link>
            <Link href="/blog" className="hover:text-black transition-colors">Blog</Link>
          </nav>

          {/* Search Bar */}
          <div className="relative group">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg group-hover:text-gray-600 transition-colors" />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="pl-10 pr-4 py-2 rounded-full bg-gray-100 text-gray-700 focus:outline-none focus:bg-white focus:ring-2 focus:ring-gray-200 w-64 transition-all duration-300"
            />
          </div>
        </div>
      </div>

      {/* ----------------- Mobile Menu Overlay ----------------- */}
      <div 
        className={`md:hidden fixed inset-0 bg-white z-40 transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ top: '72px' }} // হেডার হাইটের নিচে থেকে শুরু হবে
      >
        <div className="flex flex-col h-full px-6 py-6 overflow-y-auto">
          
          {/* Mobile Search */}
          <div className="relative mb-8">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="pl-12 pr-4 py-3 w-full rounded-full bg-gray-100 text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-all" 
            />
          </div>
          
          {/* Mobile Links */}
          <nav className="flex flex-col gap-6 font-semibold text-lg text-gray-700">
            <Link href="/bedroom" className="hover:text-black" onClick={() => setIsMobileMenuOpen(false)}>Bedroom</Link>
            <Link href="/living-room" className="hover:text-black" onClick={() => setIsMobileMenuOpen(false)}>Living room</Link>
            <Link href="/kitchen" className="hover:text-black" onClick={() => setIsMobileMenuOpen(false)}>Kitchen</Link>
            <Link href="/contact" className="hover:text-black" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            <Link href="/sale" className="text-red-500" onClick={() => setIsMobileMenuOpen(false)}>Sale</Link>
            <Link href="/blog" className="hover:text-black" onClick={() => setIsMobileMenuOpen(false)}>Blog</Link>
          </nav>

          {/* Spacer to push icons to bottom */}
          <div className="mt-auto pt-8">
            {/* Mobile Bottom Icons */}
            <div className="flex justify-between items-center px-4 py-4 bg-gray-50 rounded-2xl text-xl text-gray-600">
              <button className="flex flex-col items-center gap-1 hover:text-black transition-colors">
                <FiSun />
                <span className="text-[10px] font-medium uppercase">Theme</span>
              </button>
              <button className="flex flex-col items-center gap-1 hover:text-black transition-colors">
                <FiHeart />
                <span className="text-[10px] font-medium uppercase">Wishlist</span>
              </button>
              <button className="flex flex-col items-center gap-1 hover:text-black transition-colors">
                <FiUser />
                <span className="text-[10px] font-medium uppercase">Profile</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}