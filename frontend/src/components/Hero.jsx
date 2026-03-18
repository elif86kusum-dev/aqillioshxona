"use client";

import { motion } from "framer-motion";
import { Search, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-[800px] h-[800px] bg-orange-500/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/4"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100/80 text-orange-600 font-medium text-sm mb-6 shadow-sm border border-orange-200">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
              </span>
              Toshkent bo'ylab eng tez yetkazib berish
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6">
              Sevimli taomingiz <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">
                issiq va tez
              </span>
              <br />yetib boradi
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
              Uyda yoki ofisda - Foodify orqali shahardagi eng zo'r restoranlardan darhol buyurtma bering.
            </p>

            {/* Search Box */}
            <div className="bg-white p-3 md:p-4 rounded-2xl shadow-xl shadow-orange-500/10 flex flex-col md:flex-row gap-3 md:gap-4 max-w-xl">
              <div className="flex-1 flex items-center bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                <MapPin className="text-orange-500 w-5 h-5 mr-3 shrink-0" />
                <input 
                  type="text" 
                  placeholder="Manzilingizni kiriting..." 
                  className="bg-transparent border-none outline-none w-full text-gray-700 placeholder:text-gray-400"
                />
              </div>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-md shadow-orange-500/30 flex items-center justify-center gap-2">
                <Search className="w-5 h-5" />
                Qidirish
              </button>
            </div>

            {/* Popular tags */}
            <div className="mt-8 flex items-center gap-4 flex-wrap">
              <span className="text-gray-500 text-sm font-medium">Mashhur:</span>
              <span className="text-sm px-4 py-1.5 bg-white border border-gray-200 rounded-full text-gray-700 hover:border-orange-500 hover:text-orange-500 cursor-pointer transition-colors shadow-sm">Burger</span>
              <span className="text-sm px-4 py-1.5 bg-white border border-gray-200 rounded-full text-gray-700 hover:border-orange-500 hover:text-orange-500 cursor-pointer transition-colors shadow-sm">Pitsa</span>
              <span className="text-sm px-4 py-1.5 bg-white border border-gray-200 rounded-full text-gray-700 hover:border-orange-500 hover:text-orange-500 cursor-pointer transition-colors shadow-sm">Osh</span>
              <span className="text-sm px-4 py-1.5 bg-white border border-gray-200 rounded-full text-gray-700 hover:border-orange-500 hover:text-orange-500 cursor-pointer transition-colors shadow-sm">Sushi</span>
            </div>
          </motion.div>

          {/* Image Content (Will use placeholder color box for now since we dont have real assets) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-auto w-full max-w-lg aspect-square"
          >
            {/* Background blob for image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
            
            {/* The actual image container - beautiful glassmorphism card with food item placeholder */}
            <div className="relative z-10 w-full h-full bg-white/40 backdrop-blur-xl border border-white/60 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col items-center justify-center p-8">
              <div className="w-64 h-64 bg-gradient-to-br from-orange-400 to-red-500 rounded-full shadow-inner mb-8 flex items-center justify-center relative shadow-xl">
                 <div className="absolute inset-2 border-4 border-white/30 rounded-full border-dashed animate-[spin_20s_linear_infinite]"></div>
                 <span className="text-6xl font-black text-white mix-blend-overlay">FOOD</span>
              </div>
              
              {/* Floating elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-12 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 backdrop-blur-md"
              >
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-lg">🍔</div>
                <div>
                  <div className="text-sm font-bold text-gray-900">Mazzali Burger</div>
                  <div className="flex text-yellow-500 text-xs">
                    ★★★★★ <span className="text-gray-400 ml-1">4.9</span>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 backdrop-blur-md"
              >
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">🛵</div>
                <div>
                    <div className="text-sm font-bold text-gray-900">Tez yetkazish</div>
                    <div className="text-xs font-medium text-green-600">15-20 daqiqa</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
