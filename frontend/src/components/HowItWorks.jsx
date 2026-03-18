"use client";

import { motion } from "framer-motion";
import { Utensils, MousePointerClick, Car, Sparkles } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      id: 1,
      title: "Restoran va taom tanlang",
      description: "Bizning ilova orqali shahardagi eng sara restoranlarning menyusi bilan tanishing.",
      icon: <Utensils className="w-8 h-8 text-orange-500" />,
      color: "bg-orange-100",
      delay: 0.1
    },
    {
      id: 2,
      title: "Buyurtma bering",
      description: "O'zingizga yoqqan taomni savatga qo'shing va bir necha tugmani bosish orqali xarid qiling.",
      icon: <MousePointerClick className="w-8 h-8 text-blue-500" />,
      color: "bg-blue-100",
      delay: 0.3
    },
    {
      id: 3,
      title: "Tezkor yetkazib beramiz",
      description: "Kuryerlarimiz issiq va mazali taomni qisqa vaqt ichida eshigingizgacha olib boradi.",
      icon: <Car className="w-8 h-8 text-green-500" />,
      color: "bg-green-100",
      delay: 0.5
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-orange-50 border border-orange-100 text-orange-600 rounded-full text-sm font-bold mb-6">
            <Sparkles className="w-4 h-4" />
            Qanday ishlaydi?
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">Oddiy, Tez va Oson!</h2>
          <p className="text-lg text-gray-500">
            Bor-yo'g'i uch qadam orqali sevimli taomlaringizga ega bo'ling. 
            Vaqtingizni tejang, dam oling, qolganini bizga qo'yib bering.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line (Desktop only) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-orange-200 via-blue-200 to-green-200 -translate-y-1/2 rounded-full transform -z-10"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: step.delay }}
                className="relative flex flex-col items-center text-center bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-50"
              >
                {/* Step Number Badge */}
                <div className="absolute -top-5 w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-md border-4 border-white">
                  {step.id}
                </div>

                {/* Icon Box */}
                <div className={`w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center mb-6 mt-4 rotate-3 group-hover:rotate-6 transition-transform shadow-inner`}>
                  <div className="bg-white p-3 rounded-xl shadow-sm">
                    {step.icon}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed md:px-4">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
