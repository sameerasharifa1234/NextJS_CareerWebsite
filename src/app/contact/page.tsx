// import ContactInfoCard from "@/components/layout/ContactInfoCard";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FooterCTA from "@/components/layout/FooterCTA";
import ContactPage from "@/components/contact/ContactPage";
export default function Contact() {
    return (
        <>
            <Navbar />
            <ContactPage />
            {/* <ContactInfoCard /> */}
            <FooterCTA />
            <Footer />
        </>
    );
}