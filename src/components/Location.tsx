"use client";

export default function Location() {
  return (
    <section id="location" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-primary">오시는 길</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">
            언제나 여러분을 환영합니다
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* 지도 */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="aspect-square relative">
              <iframe
                src="https://map.naver.com/p/entry/place/1267992050?c=15.00,0,0,0,dh"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="오케이곱창 위치"
              />
            </div>
          </div>

          {/* 정보 */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6">매장 정보</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white mr-4">
                    📍
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">주소</div>
                    <div className="text-gray-600">
                      경기 안산시 상록구 월피동 506
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white mr-4">
                    📞
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">전화번호</div>
                    <a
                      href="tel:031-405-0767"
                      className="text-primary hover:text-primary-dark text-lg font-bold"
                    >
                      031-405-0767
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white mr-4">
                    🕒
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">영업시간</div>
                    <div className="text-gray-600">
                      <span className="font-bold text-primary">PM 17:00 ~ AM 01:00</span><br />
                      매일 영업
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white mr-4">
                    🏢
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">시설 안내</div>
                    <div className="text-gray-600">
                      총 2층, 테이블 11석<br />
                      홀 식사, 포장, 배달 가능
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white mr-4">
                    🚗
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">주차 안내</div>
                    <div className="text-gray-600">
                      도로변 이용 가능<br />
                      <span className="text-sm">(가게 전용 주차장 없음)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://naver.me/G2EwhNiG"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-center"
              >
                네이버 지도
              </a>
              <a
                href="tel:031-405-0767"
                className="btn-secondary text-center"
              >
                전화 걸기
              </a>
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/20 rounded-2xl p-6">
              <div className="text-center">
                <p className="font-bold text-gray-900 mb-2">
                  📢 오시는 분들께
                </p>
                <p className="text-sm text-gray-700">
                  주변 모임 장소로 많이 찾으시는<br />
                  <span className="font-bold text-primary">안산야채곱창, 월피동곱창, 상록구순대곱창</span><br />
                  전문점입니다
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
