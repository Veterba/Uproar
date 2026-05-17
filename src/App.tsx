import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import InverseSection from './components/InverseSection';
import TeamSection from './components/TeamSection';
import HowItWorks from './components/HowItWorks';
import ComparisonTable from './components/ComparisonTable';
import SecuritySection from './components/SecuritySection';
import FAQ from './components/FAQ';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import { useLenis } from './lib/lenis';

export default function App() {
  useLenis();

  return (
    <div className="min-h-screen bg-bg text-ink antialiased">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <InverseSection />
        <TeamSection />
        <HowItWorks />
        <ComparisonTable />
        <SecuritySection />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
