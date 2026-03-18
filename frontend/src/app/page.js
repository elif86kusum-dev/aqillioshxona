import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import PopularRestaurants from "@/components/PopularRestaurants";
import HowItWorks from "@/components/HowItWorks";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Categories />
      <PopularRestaurants />
      <HowItWorks />

      {/* Testimonial/CTA Section */}
      <section className="py-20 bg-orange-500 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: ' radial-gradient(#ffffff 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-extrabold text-white mb-6">Siz ham Foodify ga qo'shiling!</h2>
          <p className="text-orange-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Restoraningiz bormi yoki kuryer bo'lib ishlashni xohlaysizmi? Platformamiz orqali daromadingizni oshiring.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-600 hover:bg-orange-50 px-8 py-4 rounded-xl font-bold transition-colors shadow-lg shadow-black/10">
              Restoran qo'shish
            </button>
            <button className="bg-gray-900 text-white hover:bg-gray-800 px-8 py-4 rounded-xl font-bold transition-colors shadow-lg shadow-black/10">
              Kuryer bo'lish
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
