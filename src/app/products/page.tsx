import ProductsPage from "@/components/products/ProductsPage";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FooterCTA from "@/components/layout/FooterCTA";
export default function Page() {
    return (
        <>
            <Navbar />
            <ProductsPage />
            <FooterCTA />
            <Footer />
        </>
    );
}