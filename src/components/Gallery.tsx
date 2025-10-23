"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    "/images/KakaoTalk_20250909_151118891_01.jpg",
    "/images/KakaoTalk_20250909_151118891_02.jpg",
    "/images/KakaoTalk_20250909_151118891_03.jpg",
    "/images/KakaoTalk_20250909_151118891_04.jpg",
    "/images/KakaoTalk_20250909_151118891_05.jpg",
    "/images/KakaoTalk_20250909_151118891_06.jpg",
    "/images/KakaoTalk_20250909_151118891_07.jpg",
    "/images/KakaoTalk_20250909_151118891_10.jpg",
    "/images/KakaoTalk_20250909_151118891_11.jpg",
    "/images/KakaoTalk_20250909_151118891_12.jpg",
    "/images/KakaoTalk_20250909_151118891_13.jpg",
    "/images/KakaoTalk_20250909_151118891_14.jpg",
  ];

  return (
    <section id="gallery" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-primary">갤러리</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">
            오케이곱창의 맛있는 순간들을 만나보세요
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer group"
              onClick={() => setSelectedImage(img)}
            >
              <Image
                src={img}
                alt={`오케이곱창 갤러리 ${index + 1}`}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Modal for full-size image */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white text-4xl hover:text-gray-300"
            onClick={() => setSelectedImage(null)}
            aria-label="닫기"
          >
            ×
          </button>
          <div className="relative max-w-5xl max-h-[90vh] w-full h-full">
            <Image
              src={selectedImage}
              alt="오케이곱창"
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      )}
    </section>
  );
}
