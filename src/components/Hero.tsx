"use client";

import { useState } from "react";
import { ArrowDown, ChevronLeft, ChevronRight, MapPin, MessageCircle } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { FoodImage } from "./FoodImage";

const slides = [
  ["Pastilla2.jpeg", "بسطيلة ملكية"],
  ["main.jpeg", "ضيافة المناسبات"],
  ["instagram.jpeg", "شهيوات الفرن"],
  ["Msemen.jpg", "مسمن الدار"],
];

export function Hero() {
  const [index, setIndex] = useState(0);
  const [photo, caption] = slides[index];
  function step(direction: number) {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <section id="home" className="cover">
      <div className="cover-photo">
        <FoodImage key={photo} src={`/dishes/${photo}`} alt={caption} sizes={'(min-width: 768px) 60vw, 100vw'}
          className={photo === 'instagram.jpeg' ? 'object-cover object-[50%_69%] scale-125' : 'object-cover'}
          priority />
        <div className="slide-controls" dir="ltr">
          <button onClick={() => step(-1)} aria-label="الصورة السابقة"><ChevronLeft /></button>
          <button onClick={() => step(1)} aria-label="الصورة التالية"><ChevronRight /></button>
          <span aria-live="polite" dir="rtl">{caption}</span>
        </div>
      </div>
      <div className="cover-copy">
        <div className="flex items-center gap-2 text-sm font-semibold text-gold">
          <MapPin size={17} /> أكادير، حي السلام
        </div>
        <h1 className="font-display font-bold">رشيدة كويزين</h1>
        <p className="text-xl font-semibold sm:text-2xl">شهيوات مغربية أصيلة حسب الطلب</p>
        <p lang="fr" dir="ltr" className="mt-2 text-right font-serif text-lg italic text-stone-300">Cuisine marocaine maison · Plats et pâtisseries</p>
        <div className="mt-7 flex flex-wrap items-center gap-5">
          <WhatsAppButton><MessageCircle size={19} /> طلبي عبر الواتساب</WhatsAppButton>
          <a href="#menu" className="flex items-center gap-2 text-sm font-bold hover:text-gold">قائمة الأطباق <ArrowDown size={17} /></a>
        </div>
        <p className="mt-5 text-sm text-stone-300">الطلب من 24 حتى 72 ساعة قبل الموعد · توصيل أو استلام</p>
      </div>
    </section>
  );
}
