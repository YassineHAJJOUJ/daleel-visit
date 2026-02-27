"use client";

import Image from "next/image";
import { useState } from "react";

export default function ImageCarousel({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0);

  return (
    <div className="space-y-3">
      <div className="relative h-64 overflow-hidden rounded-2xl sm:h-80">
        <Image src={images[index]} alt={alt} fill className="object-cover" />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {images.map((img, i) => (
          <button key={img} type="button" onClick={() => setIndex(i)} className={`relative h-20 overflow-hidden rounded-lg border ${i === index ? "border-brand" : "border-slate-200"}`}>
            <Image src={img} alt={`${alt} ${i + 1}`} fill className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
