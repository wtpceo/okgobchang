"use client";

import { useState } from "react";

export default function NewFranchise() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    budget: "",
    experience: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log("가맹문의:", formData);
      setSubmitStatus("success");
      setFormData({
        name: "",
        phone: "",
        email: "",
        location: "",
        budget: "",
        experience: "",
        message: "",
      });
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }
  };

  const budgetOptions = [
    "5천만원 이하",
    "5천만원 ~ 1억원",
    "1억원 ~ 2억원",
    "2억원 ~ 3억원",
    "3억원 이상",
  ];

  const experienceOptions = [
    "외식업 경험 없음",
    "1년 미만",
    "1~3년",
    "3~5년",
    "5년 이상",
  ];

  return (
    <section id="franchise" className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary px-6 py-2 rounded-full text-sm font-bold mb-6">
            가맹 문의
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            <span className="text-primary">성공 창업</span>의<br />
            첫 걸음을 시작하세요
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            지금 바로 무료 상담을 신청하시면<br />
            1:1 맞춤 창업 컨설팅을 받으실 수 있습니다
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left - Benefits */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-primary/5 to-white rounded-2xl p-8 border border-primary/10">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-gray-900">
                <span className="p-2 bg-primary/10 rounded-lg text-primary">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                  </svg>
                </span>
                상담 신청 시 제공 혜택
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-1 text-gray-900">무료 컨설팅</div>
                    <div className="text-gray-600 text-sm">전문가의 입지 분석 및 예상 수익 시뮬레이션</div>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-1 text-gray-900">본점 시식권 제공</div>
                    <div className="text-gray-600 text-sm">직접 맛보고 결정하실 수 있도록 시식 기회 제공</div>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-1 text-gray-900">창업 가이드북</div>
                    <div className="text-gray-600 text-sm">성공적인 창업을 위한 필수 정보가 담긴 자료 제공</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-900">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                빠른 전화 상담
              </h3>
              <div className="space-y-4">
                <a
                  href="tel:031-405-0767"
                  className="block bg-gray-900 text-white font-bold py-4 px-6 rounded-lg hover:bg-gray-800 transition-all duration-300 text-center text-lg"
                >
                  031-405-0767
                </a>
                <div className="text-center text-gray-500 text-sm">
                  <div className="font-medium mb-1">상담 가능 시간</div>
                  <div>오후 5시 ~ 새벽 1시 (매일)</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                이런 분들께 추천합니다
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  안정적인 수익 모델을 찾는 예비 창업자
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  검증된 브랜드로 실패 없는 창업을 원하는 분
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  체계적인 본부 지원과 교육이 필요한 분
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  외식업 경험이 없어도 열정있는 분
                </li>
              </ul>
            </div>
          </div>

          {/* Right - Form */}
          <div className="bg-white rounded-3xl p-10 shadow-premium border-2 border-gray-100">
            <h3 className="text-2xl font-black mb-8">가맹 상담 신청</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  성함 <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="이름을 입력하세요"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  연락처 <span className="text-primary">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="010-0000-0000"
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  이메일 <span className="text-primary">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  희망 지역 <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  name="location"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="예: 경기도 안산시"
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  창업 예산 <span className="text-primary">*</span>
                </label>
                <select
                  name="budget"
                  required
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                >
                  <option value="">선택해주세요</option>
                  {budgetOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  외식업 경험 <span className="text-primary">*</span>
                </label>
                <select
                  name="experience"
                  required
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                >
                  <option value="">선택해주세요</option>
                  {experienceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  문의 내용
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="궁금하신 내용을 자유롭게 작성해주세요"
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                />
              </div>

              {submitStatus === "success" && (
                <div className="bg-green-50 border-2 border-green-200 text-green-800 px-5 py-4 rounded-xl font-medium">
                  ✓ 상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.
                </div>
              )}

              {submitStatus === "error" && (
                <div className="bg-red-50 border-2 border-red-200 text-red-800 px-5 py-4 rounded-xl font-medium">
                  ✗ 전송에 실패했습니다. 다시 시도해주세요.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white font-bold py-5 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-premium disabled:opacity-50 disabled:cursor-not-allowed text-lg transform hover:scale-[1.02]"
              >
                {isSubmitting ? "전송 중..." : "🚀 무료 상담 신청하기"}
              </button>

              <p className="text-center text-sm text-gray-500">
                신청하신 정보는 상담 목적으로만 사용되며 안전하게 보호됩니다.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
