import Home from "@/components/home/Home";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FooterCTASection from "@/components/layout/FooterCTA";
export default function Page() {
  return (
    <>
      <Navbar />
      <Home />
      <FooterCTASection />
      <Footer />
    </>
  );
}