"use client";

import { motion } from "framer-motion";
import { Star, Clock, Truck, MapPin } from "lucide-react";
import Link from "next/link";

const restaurants = [
  {
    id: 1,
    name: "Evos - Chilonzor",
    rating: 4.8,
    reviews: 1205,
    deliveryTime: "15-20",
    deliveryCost: "Bepul",
    minOrder: "30 000",
    tags: ["Fast Food", "Burger", "Halol"],
    logoBox: "bg-green-500",
    logoText: "E",
    bgGradient: "from-green-400 to-green-600"
  },
  {
    id: 2,
    name: "Max Way - Yunusobod",
    rating: 4.6,
    reviews: 840,
    deliveryTime: "20-30",
    deliveryCost: "9 000",
    minOrder: "25 000",
    tags: ["Fast Food", "Lavash", "Burger"],
    logoBox: "bg-red-500",
    logoText: "MW",
    bgGradient: "from-red-400 to-red-600"
  },
  {
    id: 3,
    name: "Rayhon Milliy Taomlar",
    rating: 4.9,
    reviews: 2100,
    deliveryTime: "30-40",
    deliveryCost: "15 000",
    minOrder: "50 000",
    tags: ["Milliy", "Osh", "Shashlik"],
    logoBox: "bg-amber-600",
    logoText: "R",
    bgGradient: "from-amber-500 to-orange-700"
  },
  {
    id: 4,
    name: "Oqtepa Lavash",
    rating: 4.7,
    reviews: 3200,
    deliveryTime: "15-25",
    deliveryCost: "10 000",
    minOrder: "20 000",
    tags: ["Fast Food", "Lavash", "Pitsa"],
    logoBox: "bg-yellow-500",
    logoText: "OL",
    bgGradient: "from-yellow-400 to-orange-500"
  }
];

export default function PopularRestaurants() {
  return (
    <section className="py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">Keng tanlovli restoranlar</h2>
            <p className="text-gray-500 text-lg">Shahardagi eng sara va sevimli maskanlar aynan siz uchun</p>
          </div>
          <Link href="/restaurants" className="group flex items-center gap-2 px-6 py-3 bg-white text-gray-900 border border-gray-200 rounded-full font-semibold hover:border-orange-500 hover:text-orange-500 transition-all shadow-sm">
            Barchasini ko'rish
            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {restaurants.map((restaurant, index) => (
            <motion.div
              key={restaurant.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-lg shadow-gray-200/50 cursor-pointer"
            >
              {/* Cover Image Placeholder */}
              <div className={`h-40 w-full bg-gradient-to-br ${restaurant.bgGradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
                {/* Decorative Pattern */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent bg-[length:20px_20px]"></div>
                
                {/* Logo */}
                <div className={`absolute -bottom-6 left-6 w-16 h-16 rounded-2xl ${restaurant.logoBox} flex items-center justify-center text-white font-extrabold text-xl border-4 border-white shadow-md z-10`}>
                  {restaurant.logoText}
                </div>
                
                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-bold text-gray-800">{restaurant.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 pt-10">
                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-orange-500 transition-colors line-clamp-1">{restaurant.name}</h3>
                
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Toshkent</span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  <span>{restaurant.reviews}+ baholar</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {restaurant.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 flex items-center gap-1.5"><Clock className="w-4 h-4" /> Yetkazish:</span>
                    <span className="font-bold text-gray-900">{restaurant.deliveryTime} daq</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 flex items-center gap-1.5"><Truck className="w-4 h-4" /> Xizmat narxi:</span>
                    <span className="font-bold text-gray-900">{restaurant.deliveryCost} so'm</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
