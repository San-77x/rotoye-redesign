import React from "react";
import { Plane, Truck, Factory, Camera, Wrench, Shield } from "lucide-react";

const TargetIndustries = () => {
  const industries = [
    {
      icon: <Plane className="w-8 h-8 text-blue-600" />,
      title: "Aerospace & Defense",
      description:
        "Mission-critical power solutions for UAVs, military drones, and aerospace applications requiring reliability and performance.",
      applications: ["Military UAVs", "Commercial Drones", "Satellite Systems"],
    },
    {
      icon: <Camera className="w-8 h-8 text-blue-600" />,
      title: "Photography & Film",
      description:
        "Professional-grade batteries for cinema drones, aerial photography, and broadcast equipment with extended flight times.",
      applications: [
        "Cinema Drones",
        "Aerial Photography",
        "Live Broadcasting",
      ],
    },
    {
      icon: <Factory className="w-8 h-8 text-blue-600" />,
      title: "Industrial Inspection",
      description:
        "Robust power systems for inspection drones, monitoring equipment, and industrial automation in harsh environments.",
      applications: [
        "Infrastructure Inspection",
        "Pipeline Monitoring",
        "Asset Management",
      ],
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-center text-3xl font-bold text-gray-900 mb-6">
            Target Industries & Applications
          </h2>
          <p className="max-w-2xl text-center mb-16 mx-auto text-md text-slate-600 leading-relaxed font-light">
            Rotoye batteries power innovation across diverse industries, from
            aerospace and defense to commercial applications, delivering
            reliable performance where it matters most.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                {industry.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {industry.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {industry.description}
              </p>
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-800 mb-2">
                  Key Applications:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {industry.applications.map((app, appIndex) => (
                    <span
                      key={appIndex}
                      className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-white rounded-xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Don't See Your Industry Listed?
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our custom engineering team specializes in developing tailored
              battery solutions for unique applications. Contact us to discuss
              your specific requirements and explore how Rotoye can power your
              innovation.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-300">
              Contact Our Engineering Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TargetIndustries;
