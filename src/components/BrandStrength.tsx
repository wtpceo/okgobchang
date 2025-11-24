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
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: "primary"
    },
    {
      number: "02",
      title: "특제 양념의 비밀",
      subtitle: "잡내 없이 깔끔한 맛",
      description: [
        "오랜 연구로 완성한 특제 양념 레시피",
        "곱창 본연의 고소함을 살리는 조리법",
        "대중적인 입맛을 사로잡은 깊은 맛",
        "높은 재방문율을 이끄는 핵심 경쟁력"
      ],
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      color: "secondary"
    },
    {
      number: "03",
      title: "검증된 운영 노하우",
      subtitle: "안정적인 수익 구조",
      description: [
        "15년 이상 축적된 현장 운영 시스템",
        "효율적인 동선과 인력 관리 노하우",
        "지역 랜드마크 맛집으로 성장한 저력",
        "안정적인 매출을 위한 마케팅 지원"
      ],
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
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
          <span className="inline-block bg-primary/20 text-primary-light px-6 py-2 rounded-full text-sm font-bold mb-6 tracking-wide">
            CORE VALUE
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            <span className="text-white">성공을 이끄는</span><br />
            <span className="text-secondary">3가지 핵심 경쟁력</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light">
            오케이곱창은 타협하지 않는 원칙과 노하우로<br />
            지속 가능한 성공을 약속합니다.
          </p>
        </div>

        {/* Strengths */}
        <div className="space-y-8 max-w-5xl mx-auto">
          {strengths.map((strength, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-white/10 hover:border-primary/50 transition-all duration-500 group"
            >
              <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Number */}
                <div className="hidden md:block">
                  <div className="text-6xl font-bold text-gray-800 group-hover:text-primary/30 transition-colors duration-500">
                    {strength.number}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 w-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-xl bg-${strength.color}/10 text-${strength.color}`}>
                      {strength.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">
                        {strength.title}
                      </h3>
                      <p className="text-gray-400 font-medium">
                        {strength.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {strength.description.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0" />
                        <span className="text-base">{item}</span>
                      </div>
                    ))}
                  </div>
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
