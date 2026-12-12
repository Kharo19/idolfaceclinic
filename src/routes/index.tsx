import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Values from "@/components/site/Values";
import About from "@/components/site/About";
import Requests from "@/components/site/Requests";
import Services from "@/components/site/Services";
import Brands from "@/components/site/Brands";
import Faq from "@/components/site/Faq";
import Reviews from "@/components/site/Reviews";
import Booking from "@/components/site/Booking";
import Contacts from "@/components/site/Contacts";
import Footer from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Values />
        <About />
        <Requests />
        <Services />
        <Brands />
        <Faq />
        <Reviews />
        <Booking />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
