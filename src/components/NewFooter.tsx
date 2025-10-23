import Link from "next/link";

export default function NewFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.05) 10px, rgba(255,255,255,.05) 20px)`
        }}></div>
      </div>

      <div className="container-custom relative z-10">
        {/* CTA Section */}
        <div className="py-16 text-center border-b border-white/10">
          <h3 className="text-3xl md:text-4xl font-black mb-6">
            <span className="text-secondary">성공 검증된</span> 오케이곱창과<br />
            함께 시작하세요
          </h3>
          <p className="text-xl text-gray-400 mb-8">
            지금 바로 무료 상담을 받아보세요
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#franchise"
              className="bg-gradient-to-r from-primary to-primary-dark text-white font-bold py-5 px-12 rounded-xl hover:shadow-premium transition-all duration-300 transform hover:scale-105 text-lg"
            >
              가맹 문의하기
            </a>
            <a
              href="tel:031-405-0767"
              className="bg-white/10 backdrop-blur-sm text-white font-bold py-5 px-12 rounded-xl hover:bg-white/20 transition-all duration-300 border-2 border-white/20 text-lg"
            >
              📞 전화 상담
            </a>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* 브랜드 */}
            <div>
              <h3 className="text-3xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
                오케이곱창
              </h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                맛! 가격! 서비스까지 모두 OK~<br />
                검증된 브랜드와 함께하는<br />
                성공 창업을 시작하세요
              </p>
              <div className="flex gap-3">
                <a
                  href="https://naver.me/G2EwhNiG"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-colors"
                  aria-label="네이버"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16.273 12.845L7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727v12.845z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* 매장 정보 */}
            <div>
              <h4 className="text-xl font-bold mb-6 text-secondary">본점 정보</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">📍</span>
                  <span>경기 안산시 상록구 월피동 506</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">📞</span>
                  <a href="tel:031-405-0767" className="hover:text-secondary transition-colors font-bold">
                    031-405-0767
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">🕒</span>
                  <span>PM 17:00 ~ AM 01:00 (매일)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">🏢</span>
                  <span>총 2층, 테이블 11석</span>
                </li>
              </ul>
            </div>

            {/* 빠른 링크 */}
            <div>
              <h4 className="text-xl font-bold mb-6 text-secondary">바로가기</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="#brand" className="text-gray-400 hover:text-secondary transition-colors flex items-center gap-2 group">
                    <span className="group-hover:translate-x-1 transition-transform">▸</span>
                    브랜드 소개
                  </Link>
                </li>
                <li>
                  <Link href="#menu" className="text-gray-400 hover:text-secondary transition-colors flex items-center gap-2 group">
                    <span className="group-hover:translate-x-1 transition-transform">▸</span>
                    메뉴
                  </Link>
                </li>
                <li>
                  <Link href="#process" className="text-gray-400 hover:text-secondary transition-colors flex items-center gap-2 group">
                    <span className="group-hover:translate-x-1 transition-transform">▸</span>
                    창업 절차
                  </Link>
                </li>
                <li>
                  <Link href="#franchise" className="text-secondary font-bold hover:text-secondary-light transition-colors flex items-center gap-2 group">
                    <span className="group-hover:translate-x-1 transition-transform">▸</span>
                    가맹 문의
                  </Link>
                </li>
                <li>
                  <Link href="#location" className="text-gray-400 hover:text-secondary transition-colors flex items-center gap-2 group">
                    <span className="group-hover:translate-x-1 transition-transform">▸</span>
                    오시는 길
                  </Link>
                </li>
              </ul>
            </div>

            {/* 브랜드 약속 */}
            <div>
              <h4 className="text-xl font-bold mb-6 text-secondary">브랜드 핵심 가치</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>국내산 100% 재료</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>당일 공수 원칙</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>15년 노하우 레시피</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>체계적 본부 지원</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
            <p>© {currentYear} 오케이곱창. All rights reserved.</p>
            <p className="text-center">
              안산야채곱창 | 월피동곱창 | 상록구순대곱창 전문점
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
