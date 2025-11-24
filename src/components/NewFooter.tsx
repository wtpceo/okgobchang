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
              <h3 className="text-3xl font-black text-white mb-6">
                오케이곱창
              </h3>
              <p className="text-gray-400 leading-relaxed mb-6 font-light">
                최상의 맛과 서비스, 합리적인 가격의 기준<br />
                성공이 검증된 프랜차이즈 브랜드와 함께<br />
                새로운 성공 스토리를 만들어가세요.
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
              <h4 className="text-xl font-bold mb-6 text-white">본점 정보</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-gray-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>경기 안산시 상록구 월피동 506</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-gray-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:031-405-0767" className="hover:text-white transition-colors">
                    031-405-0767
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-gray-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>오후 5:00 ~ 새벽 1:00 (매일)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-gray-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>총 2층, 테이블 11석 규모</span>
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
