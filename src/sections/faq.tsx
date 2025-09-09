"use client";
import { useState } from "react";

export default function FAQ() {
  const [openItem, setOpenItem] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long do Rotoye batteries typically last?",
      answer:
        "Our BatMon BMS extends battery life by up to 30% compared to standard solutions. With proper maintenance and monitoring, most customers see 2-3 years of reliable performance with thousands of charge cycles.",
    },
    {
      question: "Is the BatMon BMS compatible with my existing drone setup?",
      answer:
        "Yes! The BatMon BMS is designed for universal compatibility. It works with most major drone platforms including DJI, Autel, and custom-built systems. Our technical team provides free compatibility consultation during purchase.",
    },
    {
      question: "What's included in the warranty?",
      answer:
        "All products come with a comprehensive 2-year warranty covering manufacturing defects, software updates, and technical support. We also offer a 30-day money-back guarantee if you're not completely satisfied.",
    },
    {
      question: "How difficult is installation and setup?",
      answer:
        "Installation is straightforward and typically takes 15-30 minutes. Each product includes detailed instructions, and our support team offers free installation assistance via video call if needed.",
    },
    {
      question: "Do I need any special software or subscriptions?",
      answer:
        "No ongoing subscriptions required! Our monitoring dashboard and mobile app are included with your purchase. All software updates are free for the life of the product.",
    },
    {
      question: "What kind of technical support do you provide?",
      answer:
        "We offer comprehensive technical support including email, phone, and video support. Professional and Enterprise customers get priority support with guaranteed response times.",
    },
    {
      question: "Can I upgrade or expand my system later?",
      answer:
        "Absolutely! Our modular design allows easy expansion. You can add more BMS units, upgrade to smart chargers, or integrate additional monitoring features as your needs grow.",
    },
    {
      question: "What's your return policy?",
      answer:
        "We offer a 30-day money-back guarantee. If you're not satisfied for any reason, return the product in original condition for a full refund. Return shipping is free within the US.",
    },
    {
      question: "Do you offer volume discounts for large orders?",
      answer:
        "Yes! We provide competitive pricing for orders of 10+ units. Contact our sales team for a custom quote based on your specific requirements.",
    },
    {
      question: "How secure is the data from my drone operations?",
      answer:
        "Security is paramount. All data is encrypted in transit and at rest. We're SOC 2 compliant and never share operational data with third parties. You maintain full control of your data.",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Got questions? We've got answers. Can't find what you're looking
            for?
            <a
              href="#contact"
              className="text-blue-600 hover:text-blue-700 font-medium ml-1"
            >
              Contact our support team
            </a>
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden"
            >
              <button
                className="w-full text-left p-6 hover:bg-slate-50 transition-colors duration-200 flex items-center justify-between"
                onClick={() => setOpenItem(openItem === index ? null : index)}
              >
                <span className="text-lg font-semibold text-slate-900 pr-4">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-slate-500 transform transition-transform duration-200 flex-shrink-0 ${
                    openItem === index ? "rotate-45" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              </button>

              {openItem === index && (
                <div className="px-6 pb-6">
                  <div className="text-slate-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
