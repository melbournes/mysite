import Cursor from "./components/Cursor";
import Noise from "./components/Noise";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Manifesto from "./components/Manifesto";
import Services from "./components/Services";
import Works from "./components/Works";
import Socials from "./components/Socials";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <Noise />
      <Cursor />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Services />
        <Works />
        <Socials />
      </main>

      <Footer />
    </div>
  );
}
