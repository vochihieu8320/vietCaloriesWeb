import Icons from "./components/Icons";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Features from "./components/Features";
import PhotoAI from "./components/PhotoAI";
import HowItWorks from "./components/HowItWorks";
import Coach from "./components/Coach";
import Gamification from "./components/Gamification";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";
import SmoothScroll from "./components/SmoothScroll";

export default function Home() {
  return (
    <>
      <Icons />
      <ScrollReveal />
      <SmoothScroll />
      <Nav />
      <Hero />
      <TrustBar />
      <Features />
      <PhotoAI />
      <HowItWorks />
      <Coach />
      <Gamification />
      <Stats />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}
