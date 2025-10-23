"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function NewHero() {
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
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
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
          />
        </div>
      ))}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />

      {/* Content */}
      <div className="container-custom relative z-10 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <div className="inline-block">
              <span className="bg-primary/20 text-primary-light border border-primary-light px-6 py-2 rounded-full text-sm font-bold tracking-wider">
                가맹 문의 환영
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              <span className="block text-secondary">성공 검증된</span>
              <span className="block">오케이곱창과</span>
              <span className="block text-primary-light">함께하세요</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-200 leading-relaxed">
              앗싸곱창에서 시작해 <span className="text-secondary font-bold">수많은 단골</span>을 보유한<br />
              <span className="text-white font-bold">검증된 브랜드</span>로 당신의 성공을 보장합니다
            </p>

            <div className="grid grid-cols-3 gap-6 py-8 border-y border-white/20">
              <div className="text-center">
                <div className="text-4xl font-black text-secondary mb-2">100%</div>
                <div className="text-sm text-gray-300">국내산 재료</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-secondary mb-2">1일</div>
                <div className="text-sm text-gray-300">당일 공수</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-secondary mb-2">2층</div>
                <div className="text-sm text-gray-300">넓은 홀</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#franchise"
                className="group bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white font-bold py-5 px-10 rounded-xl transition-all duration-300 shadow-premium text-center text-lg flex items-center justify-center gap-3"
              >
                <span>무료 가맹 상담 신청</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="tel:031-405-0767"
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold py-5 px-10 rounded-xl transition-all duration-300 border-2 border-white/30 text-center text-lg"
              >
                📞 전화 상담
              </a>
            </div>
          </div>

          {/* Right Content - Info Cards */}
          <div className="hidden lg:grid gap-6">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="bg-primary rounded-xl p-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1 text-white">
                  <h3 className="text-xl font-bold mb-2">검증된 운영 시스템</h3>
                  <p className="text-gray-300">월피동 맛집으로 입소문 난 노하우 전수</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="bg-secondary rounded-xl p-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1 text-white">
                  <h3 className="text-xl font-bold mb-2">합리적인 창업 비용</h3>
                  <p className="text-gray-300">투명한 비용 구조와 안정적 수익 모델</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <div className="flex items-start gap-4">
                <div className="bg-accent rounded-xl p-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div className="flex-1 text-white">
                  <h3 className="text-xl font-bold mb-2">지속적인 본부 지원</h3>
                  <p className="text-gray-300">개점부터 운영까지 체계적 관리</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2 text-white">
          <span className="text-sm font-medium">더 알아보기</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
