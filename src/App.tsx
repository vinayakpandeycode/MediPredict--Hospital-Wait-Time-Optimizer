import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Solution } from './components/Solution';
import { OptimizationFlow } from './components/OptimizationFlow';
import { TechStack } from './components/TechStack';
import { Architecture } from './components/Architecture';
import { Results } from './components/Results';
import { Roadmap } from './components/Roadmap';
import { Team } from './components/Team';
import { Footer } from './components/Footer';
import { Dashboard } from './components/Dashboard';
import { ScrollProgress } from './components/ScrollProgress';
import { ScrollToTop } from './components/ScrollToTop';
import { Booking } from './components/Booking';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <ScrollProgress />
      <Navigation />
      <main>
        <Hero />
        <section id="features">
          <Problem />
          <Solution />
        </section>
        <Booking />
        <Dashboard />
        <section id="how-it-works">
          <OptimizationFlow />
        </section>
        <section id="technology">
          <TechStack />
          <Architecture />
        </section>
        <section id="results">
          <Results />
        </section>
        <Roadmap />
        <section id="team">
          <Team />
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}