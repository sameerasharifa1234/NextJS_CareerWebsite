import EventsPage from "@/components/events/Events";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FooterCTA from "@/components/layout/FooterCTA";
export default function Events() {
    return (
        <>
            <Navbar />
            <EventsPage />
            <FooterCTA />
            <Footer />
        </>
    );
}
