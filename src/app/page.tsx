import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Hotels from "@/components/Hotels";
import Services from "@/components/Services";
import MoreThanStay from "@/components/MoreThanStay";
import Activities from "@/components/Activities";
import PlannedForYou from "@/components/PlannedForYou";
import Gallery from "@/components/Gallery";
import ReserveCTA from "@/components/ReserveCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero is sticky, About slides up over it */}
        <div className="relative">
          <div className="sticky top-0 z-0">
            <Hero />
          </div>
          <div className="relative z-10">
            <About />
            <Hotels />
            <Services />
            <MoreThanStay />
            <Activities />
            <PlannedForYou />
            <Gallery />
            <ReserveCTA />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
