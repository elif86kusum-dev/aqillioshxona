"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, User } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-500 text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-orange-500/30">
              F
            </div>
            <span className="font-bold text-2xl text-gray-900 tracking-tight">
              Foodi<span className="text-orange-500">fy</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">
              Asosiy
            </Link>
            <Link href="/menu" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">
              Menyu
            </Link>
            <Link href="/restaurants" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">
              Restoranlar
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">
              Aloqa
            </Link>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-5">
            <button className="relative p-2 text-gray-600 hover:text-orange-500 transition-colors">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-4 h-4 bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                3
              </span>
            </button>
            <Link
              href="/login"
              className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-md"
            >
              <User className="w-4 h-4" />
              Kirish
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button className="relative p-2 text-gray-600">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-4 h-4 bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full">3</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-orange-500 p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 pt-4 pb-6 space-y-4">
              <Link href="/" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-xl text-base font-medium text-gray-700 hover:text-orange-500 hover:bg-orange-50">
                Asosiy
              </Link>
              <Link href="/menu" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-xl text-base font-medium text-gray-700 hover:text-orange-500 hover:bg-orange-50">
                Menyu
              </Link>
              <Link href="/restaurants" onClick={() => setIsOpen(false)} className="block px-3 py-3 rounded-xl text-base font-medium text-gray-700 hover:text-orange-500 hover:bg-orange-50">
                Restoranlar
              </Link>
              <div className="pt-4 border-t">
                <Link href="/login" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-2 bg-orange-500 text-white px-4 py-3 rounded-xl font-medium shadow-md shadow-orange-500/30">
                  <User className="w-5 h-5" />
                  Hisobga kirish
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
