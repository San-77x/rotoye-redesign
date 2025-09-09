import FeaturedProducts from "@/sections/featured-products";
import Footer from "@/sections/footer";
import Hero from "@/sections/hero";
import KeyBenefits from "@/sections/key-benefits";
import Navbar from "@/sections/navbar";
import TargetIndustries from "@/sections/target-industries";
import WhyRotoye from "@/sections/why-rotoye";
import SocialProof from "@/sections/social-proof";
import ProductShowcase from "@/sections/product-showcase";
import Testimonials from "@/sections/testimonials";
import FAQ from "@/sections/faq";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />
      <Hero />
      <SocialProof />
      <ProductShowcase />
      <KeyBenefits />
      <FeaturedProducts />
      <WhyRotoye />
      <TargetIndustries />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  );
}
