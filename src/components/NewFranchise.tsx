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
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl p-10 border-2 border-primary/20">
              <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                <span className="text-3xl">🎁</span>
                상담 신청 시 제공 혜택
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-1">무료 컨설팅</div>
                    <div className="text-gray-600">입지 분석 및 수익성 시뮬레이션</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-1">본점 시식권</div>
                    <div className="text-gray-600">직접 맛보고 품질 확인</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1 font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-1">창업 가이드북</div>
                    <div className="text-gray-600">성공 창업을 위한 노하우 전수</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-card">
              <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                <span className="text-3xl">📞</span>
                빠른 상담
              </h3>
              <div className="space-y-4">
                <a
                  href="tel:031-405-0767"
                  className="block bg-gradient-to-r from-primary to-primary-dark text-white font-bold py-5 px-6 rounded-xl hover:shadow-premium transition-all duration-300 text-center text-xl"
                >
                  📞 031-405-0767
                </a>
                <div className="text-center text-gray-600">
                  <div className="font-bold mb-1">상담 가능 시간</div>
                  <div>PM 17:00 ~ AM 01:00 (매일)</div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-3xl p-10 border-2 border-secondary/20">
              <h3 className="text-xl font-black mb-4 text-secondary">
                💡 이런 분들께 추천합니다
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="text-secondary">▸</span>
                  안정적인 수익 모델을 찾는 분
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-secondary">▸</span>
                  검증된 브랜드로 창업하고 싶은 분
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-secondary">▸</span>
                  체계적인 본부 지원을 원하는 분
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-secondary">▸</span>
                  외식업 경험이 없어도 OK!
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
