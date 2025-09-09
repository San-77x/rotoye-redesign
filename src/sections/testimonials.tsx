import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      title: "Senior Drone Engineer",
      company: "AeroTech Solutions",
      image: "/Images/testimonial1.jpg",
      rating: 5,
      quote: "The BatMon BMS has revolutionized our fleet management. We've seen a 40% reduction in unexpected battery failures and significantly improved our operational efficiency.",
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      title: "Operations Director",
      company: "SkyVision Drones",
      image: "/Images/testimonial2.jpg",
      rating: 5,
      quote: "Rotoye's smart charging system cut our downtime in half. The ROI was evident within the first month of implementation. Exceptional build quality and support.",
    },
    {
      id: 3,
      name: "Dr. Emily Watson",
      title: "Research Lead",
      company: "DroneCore Industries",
      image: "/Images/testimonial3.jpg",
      rating: 5,
      quote: "Outstanding reliability and performance. The predictive analytics have prevented multiple costly failures. This is exactly what the industry needed.",
    },
    {
      id: 4,
      name: "James Park",
      title: "Fleet Manager",
      company: "Urban Air Mobility",
      image: "/Images/testimonial4.jpg",
      rating: 5,
      quote: "Best investment we've made for our drone operations. The real-time monitoring gives us complete confidence in our missions. Highly recommended!",
    }
  ];

  const stats = [
    { value: "4.9/5", label: "Average Rating" },
    { value: "200+", label: "Happy Customers" },
    { value: "99.8%", label: "Customer Satisfaction" }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Don't just take our word for it. See what drone professionals are saying about our products.
          </p>

          {/* Quick Stats */}
          <div className="flex justify-center items-center gap-12 mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-blue-600">{stat.value}</div>
                <div className="text-sm text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              {/* Rating Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-slate-700 mb-6 text-lg leading-relaxed">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-slate-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-slate-600">
                    {testimonial.title} at {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-blue-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Join Hundreds of Satisfied Customers
            </h3>
            <p className="text-slate-600 mb-6">
              Experience the reliability and performance that industry professionals trust.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition-colors">
              Start Your Order Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
