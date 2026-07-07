import Hero from "@/components/Hero";
import About from "@/components/About";
import Performances from "@/components/Performances";
import Momentum from "@/components/Momentum";
import Connection from "@/components/Connection";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="performance-stack">
        <Hero />
        <About />
        <Performances />
        <Momentum />
        <Connection />
        <Booking />
        <Footer />
      </div>
    </>
  );
}
