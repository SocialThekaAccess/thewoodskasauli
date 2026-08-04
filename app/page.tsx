import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import KasauliShowcase from './components/KasauliShowcase';
import Investment from './components/Investment';
import Architecture from './components/Architecture';
import Amenities from './components/Amenities';
import Excellence from './components/Excellence';
import Location from './components/Location';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <KasauliShowcase />
        <Investment />
        <Architecture />
        <Amenities />
        <Excellence />
        <Location />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
