export default function FranchiseProcess() {
  const processes = [
    {
      step: "STEP 01",
      title: "가맹 문의 및 상담",
      description: "전화, 홈페이지를 통한 1차 상담 및 브랜드 소개",
      icon: "📞",
      duration: "1일"
    },
    {
      step: "STEP 02",
      title: "현장 방문 및 시식",
      description: "본점 방문하여 직접 시식 및 운영 현황 확인",
      icon: "🍖",
      duration: "1일"
    },
    {
      step: "STEP 03",
      title: "계약 및 교육",
      description: "가맹 계약 체결 및 2주간 집중 교육 프로그램",
      icon: "📋",
      duration: "2주"
    },
    {
      step: "STEP 04",
      title: "점포 개설 준비",
      description: "입지 선정 지원, 인테리어, 설비 구축",
      icon: "🏗️",
      duration: "1-2개월"
    },
    {
      step: "STEP 05",
      title: "오픈 준비 및 지원",
      description: "오픈 마케팅, 직원 교육, 시스템 점검",
      icon: "🎉",
      duration: "1주"
    },
    {
      step: "STEP 06",
      title: "성공적인 개점",
      description: "지속적인 본부 지원 및 운영 관리",
      icon: "🚀",
      duration: "지속"
    },
  ];

  return (
    <section id="process" className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block bg-primary/10 text-primary px-6 py-2 rounded-full text-sm font-bold mb-6">
            창업 프로세스
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            <span className="text-primary">체계적인 시스템</span>으로<br />
            성공 창업을 완성합니다
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            가맹 문의부터 개점, 그리고 이후 운영까지<br />
            전 과정을 체계적으로 지원합니다
          </p>
        </div>

        {/* Process Timeline */}
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8">
            {processes.map((process, index) => (
              <div
                key={index}
                className="relative"
              >
                {/* Connection Line */}
                {index < processes.length - 1 && (
                  <div className="hidden md:block absolute left-[72px] top-[120px] w-0.5 h-16 bg-gradient-to-b from-primary to-primary/30" />
                )}

                <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 md:p-10 shadow-card hover:shadow-premium transition-all duration-300 border-2 border-transparent hover:border-primary/20 group">
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className="bg-gradient-to-br from-primary to-primary-dark text-white w-32 h-32 rounded-2xl flex items-center justify-center text-6xl group-hover:scale-110 transition-transform shadow-lg">
                        {process.icon}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="inline-block bg-primary/10 text-primary text-xs font-bold px-4 py-2 rounded-full mb-4">
                        {process.step}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-black mb-3 text-gray-900">
                        {process.title}
                      </h3>
                      <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                        {process.description}
                      </p>
                      <div className="flex items-center gap-2 text-primary font-bold">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>소요 기간: {process.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-gray-50 to-primary/5 rounded-3xl p-12 border-2 border-primary/10">
            <h3 className="text-3xl font-black mb-4">
              창업의 모든 과정, 함께 합니다
            </h3>
            <p className="text-xl text-gray-600 mb-8">
              처음부터 끝까지 본부가 함께하는 체계적인 시스템
            </p>
            <a
              href="#franchise"
              className="inline-block bg-gradient-to-r from-primary to-primary-dark text-white font-bold py-5 px-12 rounded-xl hover:shadow-premium transition-all duration-300 text-lg transform hover:scale-105"
            >
              지금 바로 시작하기 →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
