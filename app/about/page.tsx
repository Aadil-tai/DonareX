import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import MissionVision from "@/components/public/MissionVision";

export const metadata = {
  title: "About — DonareX",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <div className="py-10 text-center">
          <h1 className="text-4xl font-bold text-primary mb-4">About Us</h1>
          <p className="text-gray-600 max-w-xl mx-auto">
            DonareX is a charitable platform dedicated to supporting elderly people through compassion, care, and community.
          </p>
        </div>
        <MissionVision />
      </main>
      <Footer />
    </>
  );
}
