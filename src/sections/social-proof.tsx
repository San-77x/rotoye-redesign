import Image from "next/image";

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

  const logos = [
    { name: "Skymul", src: "/Images/skymul.png" },
    { name: "DroneTech", src: "/Images/skymul.png" },
    { name: "AeroSystems", src: "/Images/skymul.png" },
    { name: "FlightCore", src: "/Images/skymul.png" },
    { name: "DroneWorks", src: "/Images/skymul.png" },
  ];

  return (
    <section className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6">
        {/* Trust Indicators */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-8">
            Trusted by Industry Leaders
          </p>

          {/* Company Logos */}
          <div className="flex justify-center items-center gap-12 flex-wrap mb-12 opacity-60 hover:opacity-100 transition-opacity duration-300">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="grayscale hover:grayscale-0 transition-all duration-300"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={100}
                  height={60}
                  className="object-contain h-12 w-auto"
                />
              </div>
            ))}
          </div>
        </div>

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
