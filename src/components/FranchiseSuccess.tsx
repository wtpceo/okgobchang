export default function FranchiseSuccess() {
  const stats = [
    { number: "15+", label: "년", desc: "업계 경험" },
    { number: "1000+", label: "명", desc: "월 평균 방문객" },
    { number: "95%", label: "", desc: "재방문율" },
    { number: "100%", label: "", desc: "가맹점 만족도" },
  ];

  const reasons = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "안정적인 수익 구조",
      desc: "빠른 회전율과 합리적인 원가로 높은 마진 보장",
      highlight: "월 평균 매출 보장"
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
        </svg>
      ),
      title: "체계적인 교육 시스템",
      desc: "조리부터 운영까지 1:1 맞춤 교육",
      highlight: "2주 집중 교육 프로그램"
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 10-4 0 2 2 0 004 0zm14 0a2 2 0 10-4 0 2 2 0 004 0z" />
        </svg>
      ),
      title: "안정적인 식재료 공급",
      desc: "국내산 100% 신선한 재료 직접 공급",
      highlight: "본부 직접 공급 시스템"
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      title: "마케팅 지원",
      desc: "SNS, 배달앱, 지역 마케팅 전략 지원",
      highlight: "통합 마케팅 지원"
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-block bg-primary/10 text-primary px-6 py-2 rounded-full text-sm font-bold mb-6 tracking-wide">
            WHY OKAY GOPCHANG?
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            <span className="text-primary">검증된 브랜드</span>와<br />
            함께 성공하세요
          </h2>
          <p className="text-xl text-gray-600 font-light">
            15년 노하우로 완성된 시스템이<br />
            당신의 성공적인 창업을 지원합니다
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 text-center border border-gray-100"
            >
              <div className="text-4xl md:text-5xl font-black text-primary mb-2">
                {stat.number}
                <span className="text-xl md:text-2xl ml-1 text-gray-800">{stat.label}</span>
              </div>
              <div className="text-gray-500 font-medium">{stat.desc}</div>
            </div>
          ))}
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="flex items-start gap-6">
                <div className="text-primary bg-primary/5 p-4 rounded-xl group-hover:bg-primary/10 transition-colors">
                  {reason.icon}
                </div>
                <div className="flex-1">
                  <div className="inline-block bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1 rounded-full mb-3">
                    {reason.highlight}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3 text-gray-900">
                    {reason.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {reason.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gray-900 rounded-2xl p-12 md:p-16 text-center text-white shadow-xl">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            망설이지 마시고 문의주세요
          </h3>
          <p className="text-lg md:text-xl mb-10 text-gray-400">
            전문 컨설턴트가 상세하게 안내해 드립니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#franchise"
              className="bg-primary hover:bg-primary-dark text-white font-bold py-4 px-10 rounded-lg transition-all duration-300 shadow-lg text-lg flex items-center justify-center gap-2"
            >
              <span>가맹 문의하기</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="tel:031-405-0767"
              className="bg-transparent border border-gray-600 text-white hover:bg-white/5 font-bold py-4 px-10 rounded-lg transition-all duration-300 text-lg flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>031-405-0767</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
