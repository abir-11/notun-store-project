"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const categories = [
  { id: 1, title: "Bedroom", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&h=400&fit=crop&q=80", link: "/shop/bedroom" },
  { id: 2, title: "Living Room", image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=400&fit=crop&q=80", link: "/shop/living-room" },
  { id: 3, title: "Bathroom", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=400&fit=crop&q=80", link: "/shop/bathroom" },
  { id: 4, title: "Decoration", image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400&h=400&fit=crop", link: "/shop/decoration" },
  { id: 5, title: "Office", image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=400&h=400&fit=crop&q=80", link: "/shop/office" },
  { id: 6, title: "Kitchen", image: "https://i.ibb.co.com/sdv87vfR/image.jpg", link: "/shop/kitchen" },
  { id: 7, title: "Dining", image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=400&h=400&fit=crop", link: "/shop/dining" },
  { id: 8, title: "Balcony", image: "https://i.ibb.co.com/nMwNdfmg/Fairmont-117-and-Danville-104.webp", link: "/shop/balcony" },
  { id: 9, title: "Garden", image: "https://i.ibb.co.com/LXQw9tRG/0d7314b1-0ca3-410a-b345-6d751f6d2ec7-50823721fd0f05e727576b5d03e11ccc.webp", link: "/shop/garden" },
  { id: 10, title: "Kids Room", image: "https://i.ibb.co.com/0VcknwNL/81-IEypw-SL3-L-AC-UF894-1000-QL80.jpg", link: "/shop/kids-room" },
  { id: 11, title: "Gaming", image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=400&fit=crop&q=80", link: "/shop/gaming" },
  { id: 12, title: "Library", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&h=400&fit=crop&q=80", link: "/shop/library" }
];

export default function CategorySlider() {
  const carouselRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // স্ক্রল পজিশন চেক করে অ্যারো বাটন হাইড/শো করার লজিক
  const checkScroll = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 2); // -2 পিক্সেল বাফার
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scroll = (direction) => {
    if (carouselRef.current) {
      const { clientWidth } = carouselRef.current;
      const scrollAmount = direction === "left" ? -clientWidth / 2 : clientWidth / 2;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-12 md:py-16 font-sans">
      <div className="relative flex items-center group">
        
        {/* Left Arrow */}
        <button 
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          className={`absolute -left-3 md:-left-6 z-10 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.1)] border border-gray-100 flex items-center justify-center text-gray-700 transition-all duration-300 hover:bg-gray-50 hover:scale-105 ${
            canScrollLeft ? "opacity-100 cursor-pointer" : "opacity-0 cursor-default pointer-events-none"
          }`}
          aria-label="Scroll left"
        >
          <FiChevronLeft className="text-xl md:text-2xl" />
        </button>

        {/* Slider Container */}
        <div 
          ref={carouselRef}
          onScroll={checkScroll}
          className="flex overflow-x-auto gap-5 md:gap-8 snap-x snap-mandatory py-6 px-4 w-full [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categories.map((category, index) => (
            <motion.div 
              key={category.id} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="flex flex-col items-center justify-start min-w-[100px] md:min-w-[140px] snap-center cursor-pointer group/item"
              onClick={() => window.location.href = category.link}
            >
              {/* Image Circle Wrapper */}
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gray-50 flex items-center justify-center overflow-hidden mb-4 shadow-sm group-hover/item:shadow-md transition-all duration-300 ring-2 ring-transparent group-hover/item:ring-gray-200">
                <Image 
                  src={category.image} 
                  alt={category.title} 
                  width={128} // ফিক্সড সাইজ দেওয়া হলো যাতে কনফ্লিক্ট না করে
                  height={128}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover/item:scale-110" 
                  unoptimized
                />
              </div>
              
              {/* Category Title */}
              <span className="text-sm md:text-base font-semibold text-gray-600 group-hover/item:text-gray-900 transition-colors text-center w-full truncate">
                {category.title}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Right Arrow */}
        <button 
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          className={`absolute -right-3 md:-right-6 z-10 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-[0_4px_12px_rgba(0,0,0,0.1)] border border-gray-100 flex items-center justify-center text-gray-700 transition-all duration-300 hover:bg-gray-50 hover:scale-105 ${
            canScrollRight ? "opacity-100 cursor-pointer" : "opacity-0 cursor-default pointer-events-none"
          }`}
          aria-label="Scroll right"
        >
          <FiChevronRight className="text-xl md:text-2xl" />
        </button>

      </div>
    </section>
  );
}