"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const categories = [
  { id: 1, name: "Burgerlar", icon: "🍔", color: "bg-orange-100",  path: "/category/burger" },
  { id: 2, name: "Pitsalar", icon: "🍕", color: "bg-red-100", path: "/category/pizza" },
  { id: 3, name: "Shirinliklar", icon: "🍰", color: "bg-pink-100", path: "/category/dessert" },
  { id: 4, name: "Sushilar", icon: "🍣", color: "bg-teal-100", path: "/category/sushi" },
  { id: 5, name: "Ichimliklar", icon: "🥤", color: "bg-blue-100", path: "/category/drinks" },
  { id: 6, name: "Milliy taom", icon: "🥘", color: "bg-amber-100", path: "/category/national" },
  { id: 7, name: "Vegan", icon: "🥗", color: "bg-green-100", path: "/category/vegan" },
  { id: 8, name: "Nonushta", icon: "🍳", color: "bg-yellow-100", path: "/category/breakfast" },
];

export default function Categories() {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Eng mashhur kategoriyalar</h2>
            <p className="text-gray-500">Istaganingizni tanlang, biz tezda yetkazib beramiz!</p>
          </div>
          <Link href="/menu" className="text-orange-500 font-medium hover:text-orange-600 flex items-center gap-2 group">
            Barcha menyular 
            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex overflow-x-auto pb-6 -mx-4 px-4 md:grid md:grid-cols-4 lg:grid-cols-8 md:overflow-visible md:px-0 md:mx-0 md:pb-0 gap-4 hide-scrollbar">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex-shrink-0 w-28 md:w-auto"
            >
              <Link href={category.path}>
                <div className="group cursor-pointer flex flex-col items-center">
                  <div className={`w-24 h-24 ${category.color} rounded-full flex justify-center items-center text-4xl mb-4 group-hover:-translate-y-2 group-hover:shadow-lg transition-all duration-300 relative border-2 border-transparent group-hover:border-orange-200`}>
                    {category.icon}
                  </div>
                  <span className="font-semibold text-gray-800 text-sm md:text-base group-hover:text-orange-500 transition-colors text-center">
                    {category.name}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
