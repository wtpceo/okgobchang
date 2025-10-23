"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  const heroImages = [
    "/images/KakaoTalk_20250909_151118891_01.jpg",
    "/images/KakaoTalk_20250909_151118891_02.jpg",
    "/images/KakaoTalk_20250909_151118891_03.jpg",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center">
      {/* Background Images with Fade Effect */}
      {heroImages.map((img, index) => (
        <div
          key={img}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentImage ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={img}
            alt={`오케이곱창 ${index + 1}`}
            fill
            className="object-cover"
            priority={index === 0}
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="container-custom relative z-10 text-white">
        <div className="max-w-4xl">
          <p className="text-2xl md:text-3xl mb-4 font-semibold">
            맛! 가격! 서비스까지 모두 OK~
          </p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            오케이곱창
          </h1>
          <p className="text-xl md:text-2xl mb-6 leading-relaxed">
            안녕하세요!<br />
            기존 &apos;<span className="text-primary font-bold">앗싸곱창</span>&apos;에서<br />
            새롭게 찾아온 &apos;<span className="text-primary font-bold">오케이곱창</span>&apos;입니다.
          </p>
          <p className="text-lg md:text-xl mb-8 leading-relaxed">
            <span className="font-bold">안산야채곱창 맛집</span>을 찾으신다면<br />
            많은 분들이 추천하는 바로 이곳, 오케이곱창입니다.
          </p>
          <p className="text-lg md:text-xl mb-12">
            한 번 오시면 다시 찾게 되는 맛, 직접 경험해보세요!
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#franchise" className="btn-primary text-center">
              가맹문의
            </a>
            <a href="#location" className="btn-secondary text-center">
              오시는 길
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
