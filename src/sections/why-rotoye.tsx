import React from "react";
import { CheckCircle, Cog, Users, Award } from "lucide-react";

const WhyRotoye = () => {
  const trustBuilders = [
    {
      icon: <Award className="w-8 h-8 text-blue-600" />,
      title: "Proven Hardware",
      description:
        "Battle-tested battery solutions with years of reliable performance in demanding environments.",
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "Professional Grade",
      description:
        "Trusted by industry professionals in drones, robotics, and advanced technology applications worldwide.",
    },
    {
      icon: <Cog className="w-8 h-8 text-blue-600" />,
      title: "Custom Engineering",
      description:
        "Full-service custom engineering and manufacturing support tailored to your specific requirements.",
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-blue-600" />,
      title: "Quality Assurance",
      description:
        "Rigorous testing and quality control processes ensure every battery meets the highest standards.",
    },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-center text-3xl font-bold text-gray-900 mb-6">
            Why Choose Rotoye?
          </h2>
          <p className="max-w-2xl text-center mb-16  mx-auto text-md text-slate-600 leading-relaxed font-light">
            Discover what makes Rotoye the trusted choice for professionals who
            demand excellence in battery technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {trustBuilders.map((item, index) => (
            <div
              key={index}
              className="text-center group hover:transform hover:scale-105 transition-all duration-300"
            >
              <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-100 transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyRotoye;
