import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 pt-16 pb-8 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-orange-500 text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-orange-500/30">
                F
              </div>
              <span className="font-bold text-2xl text-white tracking-tight">
                Foodi<span className="text-orange-500">fy</span>
              </span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Mazali taomlar, tez yetkazib berish. Eng yaxshi restoranlar va oshpazlar bitta platformada.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Tezkor havolalar</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="hover:text-orange-500 transition-colors">Biz haqimizda</Link></li>
              <li><Link href="/menu" className="hover:text-orange-500 transition-colors">Barcha ovqatlar</Link></li>
              <li><Link href="/restaurants" className="hover:text-orange-500 transition-colors">Restoranlar ro'yxati</Link></li>
              <li><Link href="/couriers" className="hover:text-orange-500 transition-colors">Kuryer bo'lish</Link></li>
              <li><Link href="/faq" className="hover:text-orange-500 transition-colors">Ko'p so'raladigan savollar</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Kategoriyalar</h3>
            <ul className="space-y-4">
              <li><Link href="/category/fastfood" className="hover:text-orange-500 transition-colors">Fast Food</Link></li>
              <li><Link href="/category/national" className="hover:text-orange-500 transition-colors">Milliy Taomlar</Link></li>
              <li><Link href="/category/pizza" className="hover:text-orange-500 transition-colors">Pitsa va Burgerlar</Link></li>
              <li><Link href="/category/dessert" className="hover:text-orange-500 transition-colors">Shirinliklar</Link></li>
              <li><Link href="/category/drinks" className="hover:text-orange-500 transition-colors">Ichimliklar</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Bog'lanish</h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-1" />
                <span>Toshkent shahar, Yunusobod tumani, Amir Temur ko'chasi, 1A-uy</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-500 shrink-0" />
                <span>+998 71 200 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-500 shrink-0" />
                <span>info@foodify.uz</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Foodify. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex space-x-6 text-sm">
            <Link href="/privacy" className="hover:text-white transition-colors">Maxfiylik siyosati</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Foydalanish shartlari</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
