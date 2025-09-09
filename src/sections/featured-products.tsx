import Image from "next/image";

export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: "BatMon BMS",
      category: "Monitoring",
      image: "/Images/product1.webp",
      price: "$299",
    },
    {
      id: 2,
      name: "BatCha Custom Smart Charger",
      category: "Charging",
      image: "/Images/batcha1_sm.webp",
      price: "$199",
    },
    {
      id: 3,
      name: "Lorem Ipsum",
      category: "Integration",
      image: "/Images/batmon_battery-409x480.webp",
      price: "$399",
    },
  ];

  return (
    <section className="pb-20 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-center text-3xl font-bold text-gray-900 mb-6">
            Featured Products
          </h2>
          <p className="max-w-2xl text-center mb-16  mx-auto text-md text-slate-600 leading-relaxed font-light">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            euismod, nisl vel aliquam aliquet, nunc nisl aliquet nisl, vel
            aliquam nisl nisl vel nisl.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={400}
                    className="w-full h-full object-fill"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                      {product.category}
                    </span>
                    <span className="text-2xl font-bold text-gray-900">
                      {product.price}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition-colors">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
