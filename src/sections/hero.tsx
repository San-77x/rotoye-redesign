import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero() {
  const logos = [
    { name: "Skymul", src: "/Images/skymul.png" },
    { name: "DroneTech", src: "/Images/skymul.png" },
    { name: "AeroSystems", src: "/Images/skymul.png" },
    { name: "FlightCore", src: "/Images/skymul.png" },
    { name: "DroneWorks", src: "/Images/skymul.png" },
  ];

  return (
    <section className="relative">
      <div className="relative max-w-6xl mx-auto px-6 py-32">
        <div className="text-center space-y-8">
          <h1 className="text-7xl font-light tracking-tight text-slate-900">
            Smarter
            <span className="block font-medium bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Battery Technology
            </span>
            <span className="block text-5xl text-slate-600 font-light mt-2">
              for Modern Devices
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-xl text-slate-600 leading-relaxed font-light">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            euismod, nisl vel aliquam aliquet, nunc nisl aliquet nisl, vel
            aliquam nisl nisl vel nisl.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
              size="lg"
            >
              Explore Products
            </Button>
            <Button
              variant="outline"
              className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-3 rounded-full font-medium transition-all duration-200"
              size="lg"
            >
              Contact Us
            </Button>
          </div>
          <div className="text-center mt-22">
            <p className="text-sm font-medium text-slate-600 uppercase tracking-wide mb-8">
              Trusted by Industry Leaders
            </p>
            <div className="flex justify-center items-center gap-12 flex-wrap  opacity-60 hover:opacity-100 transition-opacity duration-300">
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
        </div>
      </div>
    </section>
  );
}
