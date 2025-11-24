"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function NewHero() {
  const [currentImage, setCurrentImage] = useState(0);

  const heroImages = [
    "/images/hero-bg-1.jpg",
    "/images/hero-bg-2.jpg",
    "/images/hero-bg-3.jpg",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section id="home" className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      {/* Background Images */}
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
            sizes="100vw"
            quality={60}
          />
        </div>
      ))}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />

      {/* Content */}
      <div className="container-custom relative z-10 text-center text-white pt-20">
        <div className="animate-fade-in-up">
          <div className="inline-block mb-4">
            <span className="bg-primary/90 text-white border border-primary/50 px-5 py-1.5 rounded-full text-sm font-bold tracking-wider shadow-lg backdrop-blur-sm">
              가맹 문의 환영
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 tracking-tight shadow-text">
            <span className="block text-gray-100 mb-2 text-2xl md:text-4xl font-bold">성공 검증된</span>
            <span className="block mb-2">
              <span className="text-primary">오케이곱창</span>과
            </span>
            <span className="block text-gray-100">함께하세요</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-3xl mx-auto mb-8 font-medium shadow-text">
            앗싸곱창에서 시작해 <span className="text-white font-bold">수많은 단골</span>을 보유한<br className="hidden md:block" />
            <span className="text-secondary font-bold">검증된 브랜드</span>로 당신의 성공을 보장합니다
          </p>

          {/* Simple Stats Bar */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-10 text-gray-300 border-y border-white/20 py-4 bg-black/20 backdrop-blur-md rounded-2xl max-w-3xl mx-auto">
            <div className="px-4 md:px-8 text-center border-r border-white/20 last:border-0">
              <div className="text-2xl md:text-3xl font-black text-white mb-1">100%</div>
              <div className="text-xs md:text-sm text-gray-200">국내산 재료</div>
            </div>
            <div className="px-4 md:px-8 text-center border-r border-white/20 last:border-0">
              <div className="text-2xl md:text-3xl font-black text-white mb-1">1일</div>
              <div className="text-xs md:text-sm text-gray-200">당일 공수</div>
            </div>
            <div className="px-4 md:px-8 text-center last:border-0">
              <div className="text-2xl md:text-3xl font-black text-white mb-1">2층</div>
              <div className="text-xs md:text-sm text-gray-200">넓은 홀</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#franchise"
              className="group bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-premium text-center text-lg flex items-center justify-center gap-2 w-full sm:w-auto min-w-[200px]"
            >
              <span>무료 가맹 상담</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="tel:031-405-0767"
              className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 border border-white/30 text-center text-lg flex items-center justify-center gap-2 w-full sm:w-auto min-w-[200px]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              전화 상담
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <div className="flex flex-col items-center gap-2 text-white/90 drop-shadow-md">
          <span className="text-sm font-medium tracking-widest uppercase text-[10px]">Scroll Down</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
