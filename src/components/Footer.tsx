import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* 브랜드 */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">오케이곱창</h3>
            <p className="text-gray-400 leading-relaxed">
              맛! 가격! 서비스까지 모두 OK~<br />
              언제 오셔도 변함없는 정성과<br />
              신선함으로 최고의 한 끼를 선사합니다.
            </p>
          </div>

          {/* 매장 정보 */}
          <div>
            <h4 className="text-lg font-bold mb-4">매장 정보</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📍 경기 안산시 상록구 월피동 506</li>
              <li>
                <a href="tel:031-405-0767" className="hover:text-primary transition-colors">
                  📞 031-405-0767
                </a>
              </li>
              <li>🕒 PM 17:00 ~ AM 01:00 (매일 영업)</li>
              <li>🏢 총 2층, 테이블 11석</li>
              <li>📦 홀 식사, 포장, 배달 가능</li>
            </ul>
          </div>

          {/* 빠른 링크 */}
          <div>
            <h4 className="text-lg font-bold mb-4">빠른 링크</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#about" className="text-gray-400 hover:text-primary transition-colors">
                  가게 소개
                </Link>
              </li>
              <li>
                <Link href="#menu" className="text-gray-400 hover:text-primary transition-colors">
                  메뉴
                </Link>
              </li>
              <li>
                <Link href="#cooking" className="text-gray-400 hover:text-primary transition-colors">
                  조리 과정
                </Link>
              </li>
              <li>
                <Link href="#gallery" className="text-gray-400 hover:text-primary transition-colors">
                  갤러리
                </Link>
              </li>
              <li>
                <Link href="#franchise" className="text-gray-400 hover:text-primary transition-colors">
                  가맹문의
                </Link>
              </li>
              <li>
                <Link href="#location" className="text-gray-400 hover:text-primary transition-colors">
                  오시는 길
                </Link>
              </li>
            </ul>
          </div>

          {/* 특징 */}
          <div>
            <h4 className="text-lg font-bold mb-4">우리의 약속</h4>
            <ul className="space-y-2 text-gray-400">
              <li>✓ 국내산 100% 곱창·순대</li>
              <li>✓ 당일 공수 신선도 유지</li>
              <li>✓ 특제 양념 레시피</li>
              <li>✓ 빠른 회전율로 항상 신선</li>
            </ul>
          </div>
        </div>

        {/* 하단 */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>© {currentYear} 오케이곱창. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a
                href="https://naver.me/G2EwhNiG"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                네이버 플레이스
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
