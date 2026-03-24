import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import Marquee from "@/components/public/Marquee";
import DonateForm from "@/components/public/DonateForm";

export const metadata = {
  title: "Donate — DonareX",
  description: "Make a donation to support elderly people in our community.",
};

export default function DonatePage() {
  return (
    <>
      <Header />
      <main className="p-4">
        <Marquee />
        <DonateForm />
      </main>
      <Footer />
    </>
  );
}
