import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="w-full overflow-hidden bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Work />
      <Pricing />
      <Footer />
    </main>
  );
}
