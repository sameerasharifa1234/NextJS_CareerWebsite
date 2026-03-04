import Data from "@/components/data/Data";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FooterCTASection from "@/components/layout/FooterCTA";
export default function Page() {
    return (
        <>
            <Navbar />
            <Data />
            <FooterCTASection />
            <Footer />
        </>
    );
}