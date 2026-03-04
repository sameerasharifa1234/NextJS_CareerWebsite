import Research from "@/components/research/Research";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FooterCTA from "@/components/layout/FooterCTA";
export default function ResearchPage() {
    return (
        <>
            <Navbar />
            <Research />
            <FooterCTA />
            <Footer />
        </>
    );
}