import React, { useEffect, useState } from 'react';
import { TopUtilityBar } from '@shared/components/TopUtilityBar';
import { Navbar } from '@shared/components/Navbar';
import { Footer } from '@shared/components/Footer';
import { DemoNoticeModal } from '@shared/components/DemoNoticeModal';
import { SALES_APP_URL } from '@shared/constants/brand';
import { useReveal } from '@shared/hooks/useReveal';
import { HeroAssurance } from './components/HeroAssurance';
import { InventorySection } from './components/InventorySection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { WhyTrueValueSection } from './components/WhyTrueValueSection';
import { TrueValueBranchesSection } from './components/TrueValueBranchesSection';
import { SellExchangeForm } from './components/SellExchangeForm';
import { CarDetailsModal } from './components/CarDetailsModal';

export default function App() {
  const [selectedCar, setSelectedCar] = useState(null);
  const [prefilledModel, setPrefilledModel] = useState('');
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  useReveal([]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const handleEnquireFromModal = (carName) => {
    setPrefilledModel(carName);
    setSelectedCar(null);
    const sellEl = document.getElementById('sell-exchange');
    if (sellEl) {
      sellEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const topChannels = [
    {
      key: 'arena',
      label: 'Arena',
      dotColor: '#004899',
      active: false,
      href: `${SALES_APP_URL}/?channel=arena#fleet`,
    },
    {
      key: 'nexa',
      label: 'Nexa',
      dotColor: '#94A3B8',
      active: false,
      href: `${SALES_APP_URL}/?channel=nexa#fleet`,
    },
    {
      key: 'true-value',
      label: 'True Value',
      dotColor: '#E31B23',
      active: true,
      isStatic: true,
    },
  ];

  const navLinks = [
    { label: 'Buy Cars', href: '#inventory' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Why True Value', href: '#why-true-value' },
    { label: 'Sell / Exchange', href: '#sell-exchange' },
    { label: 'New Cars (Arena / Nexa)', href: SALES_APP_URL },
  ];

  const mobileNavLinks = [
    { label: 'Buy Certified Cars', href: '#inventory' },
    { label: 'How Buying & Selling Works', href: '#how-it-works' },
    { label: 'Why True Value', href: '#why-true-value' },
    { label: 'Sell or Exchange Car', href: '#sell-exchange' },
    {
      label: 'Back to ABT Maruti (Arena / Nexa)',
      href: SALES_APP_URL,
      accent: 'blue',
    },
  ];

  return (
    <div>
      <TopUtilityBar
        channels={topChannels}
        adminLabel="Admin Panel"
        onAdminClick={() => setAdminModalOpen(true)}
      />

      <Navbar
        brandHref="#top"
        brandAlt="ABT Maruti"
        compactLogo
        brandSubtitle={{
          title: 'True Value',
          caption: 'Certified Pre-Owned',
        }}
        navLinks={navLinks}
        desktopCta={{
          label: 'Browse Cars',
          href: '#inventory',
          variant: 'navy',
        }}
        mobileMenuTitle="True Value Menu"
        mobileNavLinks={mobileNavLinks}
        mobileCta={{
          label: 'Buy a Car',
          href: '#inventory',
          variant: 'navy',
        }}
      />

      <main id="top">
        <HeroAssurance />
        <InventorySection onOpenDetails={setSelectedCar} />
        <HowItWorksSection />
        <WhyTrueValueSection />
        <TrueValueBranchesSection />
        <SellExchangeForm prefilledModel={prefilledModel} />
      </main>

      <Footer
        brandTitle="ABT MARUTI TRUE VALUE"
        brandDescription="Certified pre-owned cars with 376-point inspection, warranty support, and direct RC transfer."
        channels={[
          {
            label: 'Maruti Suzuki Arena',
            href: `${SALES_APP_URL}/?channel=arena#fleet`,
          },
          {
            label: 'NEXA Premium Range',
            href: `${SALES_APP_URL}/?channel=nexa#fleet`,
          },
          { label: 'True Value Pre-Owned', href: '#top' },
        ]}
        thirdColumnTitle="True Value Services"
        thirdColumnLinks={[
          { label: 'Buy Certified Cars', href: '#inventory' },
          { label: 'Sell or Exchange Car', href: '#sell-exchange' },
          { label: '376-Point Verification', href: '#why-true-value' },
        ]}
        contactEmail="truevalue@abtmaruti.com"
        copyrightText="© 2026 ABT Maruti True Value. All Rights Reserved."
        adminLabel="Admin Panel"
        onAdminClick={() => setAdminModalOpen(true)}
        secondaryBottomLink={{
          label: 'ABT Maruti Home',
          href: SALES_APP_URL,
        }}
      />

      <CarDetailsModal
        car={selectedCar}
        onClose={() => setSelectedCar(null)}
        onEnquireFromModal={handleEnquireFromModal}
      />

      <DemoNoticeModal
        open={adminModalOpen}
        title="True Value Admin Panel"
        targetFile="true_value_admin.php"
        onClose={() => setAdminModalOpen(false)}
      />
    </div>
  );
}
