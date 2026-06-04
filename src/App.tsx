import { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import BackgroundEffect from './components/BackgroundEffect';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import BenefitsSection from './components/BenefitsSection';
import DashboardSection from './components/DashboardSection';
import InteractiveLeaderboard from './components/InteractiveLeaderboard';
import TimelineSection from './components/TimelineSection';
import RewardsSection from './components/RewardsSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import CtaSection from './components/CtaSection';
import FooterSection from './components/FooterSection';
import ApplicationForm from './components/ApplicationForm';
import AetherChat from './components/AetherChat';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isApplyOpen, setIsApplyOpen] = useState(false);

  const handleOpenApply = () => {
    setIsApplyOpen(true);
  };

  const handleCloseApply = () => {
    setIsApplyOpen(false);
  };

  return (
    <>
      {/* 1. Futuristic main loader boot screen */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {/* Main app scope wrapping when loader triggers exit */}
      {!isLoading && (
        <div id="mainframe-scope" className="relative min-h-screen text-slate-100 flex flex-col font-sans selection:bg-[#00e5ff] selection:text-[#030307]">
          
          {/* 2. Cyber grid constellation background particle systems */}
          <BackgroundEffect />

          {/* 3. Sticky top cyber header navbar */}
          <Navbar onOpenApply={handleOpenApply} />

          {/* 4. Core visual landing layers */}
          <main className="flex-grow">
            {/* Hero module */}
            <HeroSection onOpenApply={handleOpenApply} />

            {/* About the program section */}
            <AboutSection />

            {/* Benefits section */}
            <BenefitsSection />

            {/* Live mainframe stat counters and logging terminal */}
            <DashboardSection />

            {/* High-fidelity interactive leaderboard module */}
            <InteractiveLeaderboard />

            {/* Responsibility cyber timelines */}
            <TimelineSection />

            {/* Level based achievement matrices */}
            <RewardsSection />

            {/* Glassmorphic previous student review quotes */}
            <TestimonialsSection />

            {/* Frequently asked answers accordion panels */}
            <FaqSection />

            {/* Impressive secondary glow apply CTA portal blocks */}
            <CtaSection onOpenApply={handleOpenApply} />
          </main>

          {/* 5. Bottom IIT Bombay Techfest details layout footer */}
          <FooterSection />

          {/* 6. Multi-step holographic applicator form and ticket generator */}
          <ApplicationForm isOpen={isApplyOpen} onClose={handleCloseApply} />

          {/* 7. Holographic floating cyborg AI assistant AETHER */}
          <AetherChat />

        </div>
      )}
    </>
  );
}
