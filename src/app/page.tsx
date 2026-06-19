import Header from "@/components/Header";
import CartDrawer from "@/components/CartDrawer";
import Hero from "@/components/Hero";
import ProductSection from "@/components/ProductSection";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import SocialProof from "@/components/SocialProof";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import EmailPopup from "@/components/EmailPopup";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProductSection />
        <HowItWorks />
        <Features />
        <SocialProof />
        <FAQ />
      </main>
      <Footer />
      <CartDrawer />
      <EmailPopup />
    </>
  );
}
