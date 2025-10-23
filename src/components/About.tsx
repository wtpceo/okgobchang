export default function About() {
  const promises = [
    {
      icon: "🥩",
      title: "국내산 100%",
      description: "신선한 국내산 곱창과 순대만 사용합니다",
    },
    {
      icon: "🚚",
      title: "당일 공수",
      description: "당일 생산 순대와 당일 도축 곱창만 직접 공수",
    },
    {
      icon: "🌶️",
      title: "특제 양념",
      description: "잡내 없는 매콤하고 고소한 곱창 본연의 맛",
    },
    {
      icon: "🏢",
      title: "넓은 홀 운영",
      description: "2층 홀 완비, 포장·배달 가능",
    },
  ];

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-primary">오케이곱창 본점의 약속</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            <span className="font-bold text-primary">안산야채곱창</span>,{" "}
            <span className="font-bold text-primary">월피동곱창</span>,{" "}
            <span className="font-bold text-primary">상록구순대곱창</span>을 찾으신다면<br />
            많은 분들이 추천하는 오케이곱창입니다
          </p>
        </div>

        {/* 약속 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {promises.map((promise, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-5xl mb-4">{promise.icon}</div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                {promise.title}
              </h4>
              <p className="text-gray-600">{promise.description}</p>
            </div>
          ))}
        </div>

        {/* 상세 설명 */}
        <div className="max-w-5xl mx-auto space-y-8 mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              신선함을 고집하는 이유
            </h3>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                <span className="font-bold text-primary">신선한 국내산 재료</span>를 고집하는 이유는 단순합니다.<br />
                늘 변함없는 맛, 최상의 맛을 전해드리고 싶기 때문이죠.
              </p>
              <p>
                잡내 없이 담백한 곱창, 하루만 지나도 맛이 달라지는 순대.<br />
                그래서 <span className="font-bold text-primary">당일 공수 원칙</span>을 꼭 지키고 있습니다.
              </p>
              <p>
                특제 양념이 더해지면 곱창 본연의 고소함과 매콤함이 살아납니다.<br />
                <span className="font-bold text-primary">한 번 맛보시면 다시 찾게 되는 이유</span>가 여기에 있습니다.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              푸짐함과 편리함
            </h3>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                <span className="font-bold text-primary">안산야채곱창</span> 하면 푸짐함도 빼놓을 수 없죠.<br />
                가격은 합리적이지만 상차림은 넉넉합니다.
              </p>
              <p>
                <span className="font-bold text-primary">월피동곱창</span> 전문점답게 2층에서도 편하게 식사하실 수 있고<br />
                배달과 포장도 가능해 더욱 편리하게 즐기실 수 있습니다.
              </p>
              <p>
                빠른 회전율로 늘 신선한 재료만 사용하며<br />
                <span className="font-bold text-primary">오래된 재료는 절대 쓰지 않습니다.</span><br />
                언제 방문하시든 늘 같은 맛과 품질을 보장합니다.
              </p>
            </div>
          </div>
        </div>

        {/* 마무리 메시지 */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 md:p-12 border-2 border-primary/20 text-center">
            <p className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
              맛, 푸짐함, 서비스까지 모두 만족하실 수 있도록<br />
              언제나 최선을 다하겠습니다.
            </p>
            <p className="text-lg text-gray-700">
              한 번 오시면 다시 찾게 되는 맛,<br />
              오케이곱창에서 직접 확인해보세요!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
