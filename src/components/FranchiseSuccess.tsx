export default function FranchiseSuccess() {
  const stats = [
    { number: "15+", label: "년", desc: "업계 경험" },
    { number: "1000+", label: "명", desc: "월 평균 방문객" },
    { number: "95%", label: "", desc: "재방문율" },
    { number: "100%", label: "", desc: "가맹점 만족도" },
  ];

  const reasons = [
    {
      icon: "💰",
      title: "안정적인 수익 구조",
      desc: "빠른 회전율과 합리적인 원가로 높은 마진 보장",
      highlight: "월 평균 매출 보장"
    },
    {
      icon: "🎓",
      title: "체계적인 교육 시스템",
      desc: "조리부터 운영까지 1:1 맞춤 교육",
      highlight: "2주 집중 교육 프로그램"
    },
    {
      icon: "🚚",
      title: "안정적인 식재료 공급",
      desc: "국내산 100% 신선한 재료 직접 공급",
      highlight: "본부 직접 공급 시스템"
    },
    {
      icon: "📈",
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
          <span className="inline-block bg-primary/10 text-primary px-6 py-2 rounded-full text-sm font-bold mb-6">
            왜 오케이곱창인가?
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            <span className="text-primary">검증된 브랜드</span>와<br />
            함께 성공하세요
          </h2>
          <p className="text-xl text-gray-600">
            앗싸곱창 시절부터 쌓아온 노하우로<br />
            당신의 성공 창업을 보장합니다
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-card hover:shadow-premium transition-all duration-300 text-center group hover:scale-105"
            >
              <div className="text-5xl font-black text-primary mb-2 group-hover:scale-110 transition-transform">
                {stat.number}
                <span className="text-2xl ml-1">{stat.label}</span>
              </div>
              <div className="text-gray-600 font-medium">{stat.desc}</div>
            </div>
          ))}
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-10 shadow-card hover:shadow-premium transition-all duration-300 border-2 border-transparent hover:border-primary/20 group"
            >
              <div className="flex items-start gap-6">
                <div className="text-6xl group-hover:scale-110 transition-transform">
                  {reason.icon}
                </div>
                <div className="flex-1">
                  <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3">
                    {reason.highlight}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900">
                    {reason.title}
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {reason.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-primary via-primary-dark to-primary rounded-3xl p-12 md:p-16 text-center text-white shadow-premium">
          <h3 className="text-3xl md:text-4xl font-black mb-6">
            지금 바로 시작하세요!
          </h3>
          <p className="text-xl mb-8 text-primary-100">
            무료 상담으로 창업의 첫 걸음을 시작해보세요
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#franchise"
              className="bg-white text-primary hover:bg-gray-100 font-bold py-5 px-12 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-lg"
            >
              가맹 문의하기
            </a>
            <a
              href="tel:031-405-0767"
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold py-5 px-12 rounded-xl transition-all duration-300 text-lg"
            >
              📞 031-405-0767
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
