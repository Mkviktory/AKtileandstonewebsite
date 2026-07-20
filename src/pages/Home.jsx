import Navbar from '@/components/Navbar';
import AnalyticsTracker from '@/components/AnalyticsTracker';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import WhyChoose from '@/components/WhyChoose';
import MaterialGuides from '@/components/MaterialGuides';
import Portfolio from '@/components/Portfolio';
import InstagramFeed from '@/components/InstagramFeed';
import Process from '@/components/Process';
import ServiceArea from '@/components/ServiceArea';
import QuoteForm from '@/components/QuoteForm';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingQuote from '@/components/FloatingQuote';
import ScrollProgress from '@/components/ScrollProgress';

export default function Home() {
  return (
    <div className="bg-basalt">
      <ScrollProgress />
      <AnalyticsTracker />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <Services />
        <WhyChoose />
        <MaterialGuides />
        <Portfolio />
        <InstagramFeed />
        <Process />
        <ServiceArea />
        <QuoteForm />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingQuote />
    </div>
  );
}