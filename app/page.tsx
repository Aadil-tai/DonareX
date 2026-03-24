import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import HeroSection from "@/components/public/HeroSection";
import MissionVision from "@/components/public/MissionVision";
import ContactUs from "@/components/public/ContactUs";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="p-4 lg:p-12">
        <section id="home">
          <HeroSection />
        </section>
        <section id="about">
          <MissionVision />
        </section>
        <section id="contact">
          <ContactUs />
        </section>
      </main>
      <Footer />
    </>
  );
}
