import { useEffect, useState } from 'react';
import type { PackageId } from './data/siteData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustStrip from './components/TrustStrip';
import WhatWeCreateSection from './components/WhatWeCreateSection';
import HowItWorksSection from './components/HowItWorksSection';
import PackagesSection from './components/PackagesSection';
import SamplesSection from './components/SamplesSection';
import TermsAndFaqSection from './components/TermsAndFaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { PrivacyPolicyPage, TermsOfServicePage } from './components/LegalPages';

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '');
  if (cleaned === '/privacy') return '/privacy';
  if (cleaned === '/terms') return '/terms';
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [selectedPackage, setSelectedPackage] = useState<PackageId>('Growth');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (currentPath === '/privacy') {
      document.title = 'Privacy Policy | ClipToSocial';
    } else if (currentPath === '/terms') {
      document.title = 'Terms of Service | ClipToSocial';
    } else {
      document.title = 'ClipToSocial | Monthly Reels, Shorts & Carousels for Local Businesses';
    }
  }, [currentPath]);

  const navigate = (path: string, hash?: string) => {
    const normalized = normalizePath(path);
    const targetUrl = hash ? `${normalized}${hash}` : normalized;

    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', targetUrl);
      setCurrentPath(normalized);
    } else if (hash) {
      window.history.replaceState({}, '', targetUrl);
    }

    if (hash) {
      const targetId = hash.replace(/^#/, '');
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FB] text-[#0B1220]">
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      {currentPath === '/privacy' ? (
        <PrivacyPolicyPage onNavigate={navigate} />
      ) : currentPath === '/terms' ? (
        <TermsOfServicePage onNavigate={navigate} />
      ) : (
        <main className="flex-1">
          <HeroSection />
          <TrustStrip />
          <WhatWeCreateSection />
          <HowItWorksSection />
          <PackagesSection onSelectPackage={setSelectedPackage} onNavigate={navigate} />
          <SamplesSection />
          <TermsAndFaqSection onNavigate={navigate} />
          <ContactSection
            selectedPackage={selectedPackage}
            onSelectPackage={setSelectedPackage}
          />
        </main>
      )}

      <Footer onNavigate={navigate} />
    </div>
  );
}
