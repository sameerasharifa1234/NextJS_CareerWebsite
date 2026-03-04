import AboutPage from "@/components/about/About";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FooterCTA from "@/components/layout/FooterCTA";
export default function About() {
    return (
        <>
            <Navbar />
            <AboutPage />
            <FooterCTA />
            <Footer />
        </>
    );
}