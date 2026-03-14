"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const slides = [
  {
    id: 1,
    image: "https://placehold.co/1200x400/F5F0E8/3D2C29?text=北海道のお土産",
    alt: "北海道のお土産",
  },
  {
    id: 2,
    image: "https://placehold.co/1200x400/E8F0E8/3D2C29?text=旬の特産品",
    alt: "旬の特産品",
  },
  {
    id: 3,
    image: "https://placehold.co/1200x400/FFF9E6/3D2C29?text=新着商品",
    alt: "新着商品",
  },
];

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full overflow-hidden">
      <div className="relative aspect-[3/1] min-h-[200px] md:min-h-[300px]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      <Button
        variant="secondary"
        size="icon"
        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 rounded-full size-10 opacity-80 hover:opacity-100"
        onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
      >
        <ChevronLeft className="size-6" />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        className="absolute right-2 top-1/2 -translate-y-1/2 z-20 rounded-full size-10 opacity-80 hover:opacity-100"
        onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
      >
        <ChevronRight className="size-6" />
      </Button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`size-2 rounded-full transition-colors ${
              index === current ? "bg-white" : "bg-white/50"
            }`}
            onClick={() => setCurrent(index)}
            aria-label={`スライド ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
