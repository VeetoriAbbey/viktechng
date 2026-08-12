import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Security from "@/components/Security";
import BrandTransition from "@/components/BrandTransition";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Preloader />
      <CustomCursor />
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Security />
      <BrandTransition />
      <Contact />
    </main>
  );
}