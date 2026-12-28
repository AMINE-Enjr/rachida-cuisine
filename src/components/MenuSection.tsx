"use client";

import { useMemo, useState } from "react";
import { Clock3, MessageCircle } from "lucide-react";
import { MENU_ITEMS, type MenuCategory } from "@/lib/menu";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FoodImage } from "@/components/FoodImage";

const FILTERS: { id: "all" | MenuCategory; label: string; photo: string }[] = [
  { id: "all", label: "الكل", photo: "main.jpeg" },
  { id: "occasions", label: "المناسبات", photo: "Pastilla.jpeg" },
  { id: "traditional", label: "بلدي وحلويات", photo: "chabakia.jpg" },
  { id: "savory", label: "مملحات", photo: "pizza-margherita.jpg" },
];

export function MenuSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");

  const items = useMemo(() => {
    if (filter === "all") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section id="menu" className="py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="sr-only">قائمة الأطباق</h2>
        <div className="highlights" role="group" aria-label="تصنيف الأطباق">
          {FILTERS.map((tab) => (
            <button key={tab.id} type="button" aria-pressed={filter === tab.id}
              onClick={() => setFilter(tab.id)}>
              <span><FoodImage src={`/dishes/${tab.photo}`} alt="" sizes="94px" /></span>
              {tab.label}
            </button>
          ))}
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-xl border border-stone-700/80 bg-cream shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-square overflow-hidden">
                <FoodImage
                  src={item.image}
                  alt={item.imageAlt}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute top-3 start-3 inline-flex items-center gap-1 rounded-full bg-black/85 px-3 py-1 text-xs font-semibold text-terracotta shadow-sm">
                  <Clock3 className="size-3.5" />
                  {item.notice}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-xl font-bold text-stone-100">{item.title}</h3>
                <p className="mt-0.5 text-sm text-saffron">{item.subtitle}</p>
                <p className="mt-3 flex-1 text-sm leading-7 text-stone-300">{item.description}</p>
                <WhatsAppButton dishTitle={item.title} className="mt-5 w-full">
                  <MessageCircle className="size-4" />
                  كوموندي دابا
                </WhatsAppButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
