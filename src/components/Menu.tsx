import Image from "next/image";

export default function Menu() {
  const menuCategories = [
    {
      title: "대표 메뉴",
      items: [
        { name: "곱창구이", image: "/images/KakaoTalk_20250909_151118891_04.jpg" },
        { name: "순대", image: "/images/KakaoTalk_20250909_151118891_05.jpg" },
        { name: "양념곱창", image: "/images/KakaoTalk_20250909_151118891_06.jpg" },
        { name: "모듬구이", image: "/images/KakaoTalk_20250909_151118891_07.jpg" },
      ],
    },
  ];

  return (
    <section id="menu" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="heading-primary">메뉴</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">
            신선한 국내산 재료로 만드는 특별한 맛
          </p>
        </div>

        {menuCategories.map((category, catIndex) => (
          <div key={catIndex} className="mb-16">
            <h3 className="text-2xl md:text-3xl font-bold text-center mb-12">
              {category.title}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {category.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="relative aspect-square">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-center">{item.name}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="text-center bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-4xl mx-auto">
          <p className="text-lg text-gray-700 mb-4">
            자세한 메뉴와 가격은 매장으로 문의해주세요
          </p>
          <a
            href="tel:031-405-0767"
            className="inline-block text-2xl font-bold text-primary hover:text-primary-dark transition-colors"
          >
            📞 031-405-0767
          </a>
        </div>
      </div>
    </section>
  );
}
