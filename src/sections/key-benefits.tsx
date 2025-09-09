import React from "react";

const KeyBenefits = () => {
  const benefits = [
    {
      icon: "🔋",
      title: "Lorem ipsum dolor",
      description:
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
    },
    {
      icon: "⚡",
      title: "Ut enim ad minim",
      description: "Veniam quis nostrud exercitation ullamco laboris nisi",
    },
    {
      icon: "📊",
      title: "Duis aute irure",
      description:
        "In reprehenderit in voluptate velit esse cillum dolore eu fugiat",
    },
    {
      icon: "🛠",
      title: "Excepteur sint occaecat",
      description: "Cupidatat non proident sunt in culpa qui officia deserunt",
    },
  ];

  return (
    <section className="px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-3xl font-bold text-gray-900 mb-6">
          Key Benefits
        </h2>
        <p className="max-w-2xl text-center mb-16  mx-auto text-md text-slate-600 leading-relaxed font-light">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod,
          nisl vel aliquam aliquet, nunc nisl aliquet nisl, vel aliquam nisl
          nisl vel nisl.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyBenefits;
