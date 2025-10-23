export default function BrandStrength() {
  const strengths = [
    {
      number: "01",
      title: "신선함에 대한 집착",
      subtitle: "당일 공수 원칙",
      description: [
        "당일 생산된 순대만 사용",
        "당일 도축된 곱창만 직접 공수",
        "빠른 회전율로 오래된 재료 절대 사용 안함",
        "신선도가 곧 맛의 차이"
      ],
      icon: "🥩",
      color: "primary"
    },
    {
      number: "02",
      title: "특제 양념의 비밀",
      subtitle: "잡내 제로, 고소함 100%",
      description: [
        "오랜 연구로 완성한 특제 양념 레시피",
        "곱창 본연의 고소함을 살리는 조리법",
        "매콤하면서도 깊은 맛의 조화",
        "한 번 맛보면 잊을 수 없는 그 맛"
      ],
      icon: "🌶️",
      color: "secondary"
    },
    {
      number: "03",
      title: "검증된 운영 노하우",
      subtitle: "앗싸곱창 시절부터의 경험",
      description: [
        "15년 이상 축적된 운영 노하우",
        "수많은 단골 고객의 신뢰",
        "안산 월피동 대표 맛집으로 입소문",
        "주변 모임 장소로 선호되는 명소"
      ],
      icon: "⭐",
      color: "accent"
    },
  ];

  return (
    <section id="brand" className="section-padding bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.05) 10px, rgba(255,255,255,.05) 20px)`
        }}></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block bg-primary/20 text-primary-light px-6 py-2 rounded-full text-sm font-bold mb-6">
            브랜드 핵심 가치
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            <span className="text-secondary">오케이곱창</span>이<br />
            특별한 이유
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            단순한 곱창집이 아닌, 성공이 검증된<br />
            프랜차이즈 브랜드입니다
          </p>
        </div>

        {/* Strengths */}
        <div className="space-y-8 max-w-5xl mx-auto">
          {strengths.map((strength, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-3xl p-10 md:p-12 border border-white/10 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Number */}
                <div className="flex-shrink-0">
                  <div className="text-7xl font-black text-primary/30 group-hover:text-primary/50 transition-colors">
                    {strength.number}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-5xl">{strength.icon}</span>
                    <div>
                      <h3 className="text-3xl font-black mb-2">
                        {strength.title}
                      </h3>
                      <p className="text-secondary font-bold text-lg">
                        {strength.subtitle}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {strength.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300">
                        <svg className="w-6 h-6 text-secondary flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-lg">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-5xl font-black text-secondary mb-2">국내산</div>
            <div className="text-xl text-gray-400">100% 국내산 재료만 사용</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-black text-secondary mb-2">당일</div>
            <div className="text-xl text-gray-400">당일 공수 신선도 유지</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-black text-secondary mb-2">특제</div>
            <div className="text-xl text-gray-400">15년 노하우 양념 레시피</div>
          </div>
        </div>
      </div>
    </section>
  );
}
