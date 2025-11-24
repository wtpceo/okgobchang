import Image from "next/image";

export default function Menu() {
  const menuCategories = [
    {
      title: "대표 메뉴",
      items: [
        { name: "곱창구이", image: "/images/menu-gobchang.jpg" },
        { name: "순대", image: "/images/menu-sundae.jpg" },
        { name: "양념곱창", image: "/images/menu-seasoned.jpg" },
        { name: "모듬구이", image: "/images/menu-assorted.jpg" },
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
                  <div className="relative aspect-square overflow-hidden group">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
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
            className="inline-flex items-center gap-2 text-2xl font-bold text-primary hover:text-primary-dark transition-colors"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            031-405-0767
          </a>
        </div>
      </div>
    </section>
  );
}
