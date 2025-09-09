export default function SocialProof() {
  const stats = [
    {
      number: "500+",
      label: "Drones Powered",
      description: "Batteries deployed worldwide",
    },
    {
      number: "99.2%",
      label: "Uptime Rate",
      description: "Industry-leading reliability",
    },
    {
      number: "50+",
      label: "Partners",
      description: "Trusted manufacturers",
    },
    {
      number: "24/7",
      label: "Support",
      description: "Expert technical assistance",
    },
  ];

  return (
    <section className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                {stat.number}
              </div>
              <div className="font-semibold text-slate-900 mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-slate-600">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
