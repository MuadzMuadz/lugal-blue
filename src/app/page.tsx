import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import TrustBar from "@/components/TrustBar";
import ServiceSection from "@/components/ServiceSection";
import PortfolioSection from "@/components/PortfolioSection";
import LeadForm from "@/components/LeadForm";

export default function Home() {
    return (
        <main>
            <Navbar />
            <HeroSection />
            <div id="services">
                <TrustBar />
                <ServiceSection />
            </div>
            <div id="portfolio">
                <PortfolioSection />
            </div>
            <div id="consultation">
                <LeadForm />
            </div>
        </main>
    );
}
