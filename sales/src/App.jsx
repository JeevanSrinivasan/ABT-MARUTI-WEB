import React, { useEffect, useMemo, useState } from 'react';
import { TopUtilityBar } from '@shared/components/TopUtilityBar';
import { Navbar } from '@shared/components/Navbar';
import { Footer } from '@shared/components/Footer';
import { useReveal } from '@shared/hooks/useReveal';
import { useSalesContent } from './hooks/useSalesContent';
import { HeroSlider } from './components/HeroSlider';
import { FleetSection } from './components/FleetSection';
import { OffersCalculator } from './components/OffersCalculator';
import { WhyAbtSection } from './components/WhyAbtSection';
import { ShowroomsSection } from './components/ShowroomsSection';
import { DualEnquirySection } from './components/DualEnquirySection';
import { CarDetailsModal } from './components/CarDetailsModal';
import { AdminLoginModal } from './components/admin/AdminLoginModal';
import { AdminPanel } from './components/admin/AdminPanel';

import { HeroAssurance } from '@true-value/components/HeroAssurance';
import { InventorySection } from '@true-value/components/InventorySection';
import { HowItWorksSection } from '@true-value/components/HowItWorksSection';
import { WhyTrueValueSection } from '@true-value/components/WhyTrueValueSection';
import { TrueValueBranchesSection } from '@true-value/components/TrueValueBranchesSection';
import { SellExchangeForm } from '@true-value/components/SellExchangeForm';
import { CarDetailsModal as TvCarDetailsModal } from '@true-value/components/CarDetailsModal';

function getInitialChannel() {
  if (typeof window === 'undefined') return 'arena';
  const params = new URLSearchParams(window.location.search);
  const channel = params.get('channel');
  return channel === 'nexa' ? 'nexa' : 'arena';
}

function getInitialPage() {
  if (typeof window === 'undefined') return 'sales';
  const params = new URLSearchParams(window.location.search);
  return params.get('page') === 'true-value' ? 'true-value' : 'sales';
}

export default function App() {
  const {
    content,
    enquiries,
    updateSection,
    addEnquiry,
    updateEnquiryStatus,
    deleteEnquiry,
    resetAllToDefaults,
  } = useSalesContent();

  const [activePage, setActivePage] = useState(getInitialPage);
  const [activeTab, setActiveTab] = useState(getInitialChannel);
  const [selectedCar, setSelectedCar] = useState(null);
  const [preselectedVehicle, setPreselectedVehicle] = useState('');

  const [selectedTvCar, setSelectedTvCar] = useState(null);
  const [tvPrefilledModel, setTvPrefilledModel] = useState('');

  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);

  useReveal([activePage, activeTab, isAdminView]);

  useEffect(() => {
    if (isAdminView) {
      document.title = 'ABT Maruti Admin | Sales & True Value';
    } else if (activePage === 'true-value') {
      document.title = 'ABT Maruti True Value | Certified Pre-Owned Cars';
    } else {
      document.title = 'ABT Maruti | Arena, Nexa & True Value';
    }
  }, [activePage, isAdminView]);

  useEffect(() => {
    if (!isAdminView && typeof window !== 'undefined' && window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [isAdminView, activePage]);

  const phoneHref = useMemo(() => {
    const clean = String(content.siteContact.phone || '').replace(/[^\d+]/g, '');
    return clean ? `tel:${clean}` : 'tel:+919876543210';
  }, [content.siteContact.phone]);

  const footerSocialLinks = useMemo(
    () => [
      {
        key: 'arena-instagram',
        label: 'Arena',
        href: content.siteContact.arenaInstagram,
        variant: 'arena',
        ariaLabel: 'ABT Maruti Arena Instagram',
      },
      {
        key: 'nexa-instagram',
        label: 'Nexa',
        href: content.siteContact.nexaInstagram,
        variant: 'nexa',
        ariaLabel: 'ABT Maruti Nexa Instagram',
      },
    ],
    [content.siteContact.arenaInstagram, content.siteContact.nexaInstagram]
  );

  const vehicleDropdownOptions = useMemo(() => {
    const cars = [...content.arenaCars, ...content.nexaCars];
    return [
      { value: '', label: 'Choose vehicle model...' },
      ...cars.map((car) => ({
        value: car.name,
        label: `${car.name} (${car.channel})`,
      })),
    ];
  }, [content.arenaCars, content.nexaCars]);

  const handleOpenAdmin = () => {
    if (isAdminAuthenticated) {
      setIsAdminView(true);
    } else {
      setLoginModalOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    setLoginModalOpen(false);
    setIsAdminView(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const scrollToTarget = (selector) => {
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        if (!selector) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.querySelector(selector);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    });
  };

  const navigateToTrueValue = (hashSelector = '') => {
    setSelectedCar(null);
    setIsAdminView(false);
    setActivePage('true-value');
    scrollToTarget(hashSelector);
  };

  const navigateToSales = (channel = null, hashSelector = '') => {
    setSelectedTvCar(null);
    setIsAdminView(false);
    if (channel === 'arena' || channel === 'nexa') {
      setActiveTab(channel);
    }
    setActivePage('sales');
    scrollToTarget(hashSelector);
  };

  if (isAdminView) {
    return (
      <AdminPanel
        content={content}
        enquiries={enquiries}
        onUpdateSection={updateSection}
        onUpdateEnquiryStatus={updateEnquiryStatus}
        onDeleteEnquiry={deleteEnquiry}
        onResetAll={resetAllToDefaults}
        onPreviewSales={() => navigateToSales(null, '')}
        onPreviewTrueValue={() => navigateToTrueValue('')}
        onLogout={() => {
          setIsAdminAuthenticated(false);
          setIsAdminView(false);
        }}
      />
    );
  }

  /* =========================================================
     TRUE VALUE LANDING PAGE VIEW
  ========================================================= */
  if (activePage === 'true-value') {
    const tvTopChannels = [
      {
        key: 'arena',
        label: 'Arena',
        dotColor: '#004899',
        active: false,
        onClick: () => navigateToSales('arena', '#fleet'),
      },
      {
        key: 'nexa',
        label: 'Nexa',
        dotColor: '#94A3B8',
        active: false,
        onClick: () => navigateToSales('nexa', '#fleet'),
      },
      {
        key: 'true-value',
        label: 'True Value',
        dotColor: '#E31B23',
        active: true,
        isStatic: true,
      },
    ];

    const tvNavLinks = [
      { label: 'Buy Cars', href: '#inventory' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Why True Value', href: '#why-true-value' },
      { label: 'Sell / Exchange', href: '#sell-exchange' },
      {
        label: 'New Cars (Arena / Nexa)',
        href: '#sales',
        onClick: () => navigateToSales(null, ''),
      },
    ];

    const tvMobileNavLinks = [
      { label: 'Buy Certified Cars', href: '#inventory' },
      { label: 'How Buying & Selling Works', href: '#how-it-works' },
      { label: 'Why True Value', href: '#why-true-value' },
      { label: 'Sell or Exchange Car', href: '#sell-exchange' },
      {
        label: 'Back to ABT Maruti (Arena / Nexa)',
        href: '#sales',
        accent: 'blue',
        onClick: () => navigateToSales(null, ''),
      },
    ];

    return (
      <div>
        <TopUtilityBar
          channels={tvTopChannels}
          adminLabel="Admin Panel"
          onAdminClick={handleOpenAdmin}
          phoneDisplay={content.siteContact.phone}
          phoneHref={phoneHref}
        />

        <Navbar
          brandHref="#top"
          brandAlt="ABT Maruti"
          compactLogo
          brandSubtitle={{
            title: 'True Value',
            caption: 'Certified Pre-Owned',
          }}
          navLinks={tvNavLinks}
          desktopCta={{
            label: 'Browse Cars',
            href: '#inventory',
            variant: 'navy',
          }}
          mobileMenuTitle="True Value Menu"
          mobileNavLinks={tvMobileNavLinks}
          mobileCta={{
            label: 'Buy a Car',
            href: '#inventory',
            variant: 'navy',
          }}
          phoneDisplay={content.siteContact.phone}
          phoneHref={phoneHref}
        />

        <main id="top">
          <HeroAssurance
            slides={content.trueValue.hero.slides}
            pillText={content.trueValue.hero.pillText}
            title={content.trueValue.hero.title}
            subtitle={content.trueValue.hero.subtitle}
            assuranceTitle={content.trueValue.hero.assuranceTitle}
            assuranceSubtitle={content.trueValue.hero.assuranceSubtitle}
            assuranceBadge={content.trueValue.hero.assuranceBadge}
            assuranceItems={content.trueValue.hero.assuranceItems}
            onNavigateToSales={navigateToSales}
          />
          <InventorySection
            cars={content.trueValue.cars}
            onOpenDetails={setSelectedTvCar}
          />
          <HowItWorksSection
            buyerSteps={content.trueValue.buyerSteps}
            sellerSteps={content.trueValue.sellerSteps}
          />
          <WhyTrueValueSection cards={content.trueValue.whyCards} />
          <TrueValueBranchesSection branches={content.trueValue.branches} />
          <SellExchangeForm
            prefilledModel={tvPrefilledModel}
            onSubmitEnquiry={addEnquiry}
          />
        </main>

        <Footer
          brandTitle={content.trueValue.brandTitle}
          brandDescription={content.trueValue.brandDescription}
          channels={[
            {
              label: 'Maruti Suzuki Arena',
              href: '#fleet',
              onClick: () => navigateToSales('arena', '#fleet'),
            },
            {
              label: 'NEXA Premium Range',
              href: '#fleet',
              onClick: () => navigateToSales('nexa', '#fleet'),
            },
            { label: 'True Value Pre-Owned', href: '#top' },
          ]}
          thirdColumnTitle="True Value Services"
          thirdColumnLinks={[
            { label: 'Buy Certified Cars', href: '#inventory' },
            { label: 'Sell or Exchange Car', href: '#sell-exchange' },
            { label: '376-Point Verification', href: '#why-true-value' },
          ]}
          contactEmail={content.trueValue.contactEmail}
          phoneDisplay={content.siteContact.phone}
          socialLinks={footerSocialLinks}
          copyrightText={content.trueValue.copyrightText}
          adminLabel="Admin Panel"
          onAdminClick={handleOpenAdmin}
          secondaryBottomLink={{
            label: 'ABT Maruti Home',
            href: '#sales',
            onClick: () => navigateToSales(null, ''),
          }}
        />

        <TvCarDetailsModal
          car={selectedTvCar}
          onClose={() => setSelectedTvCar(null)}
          onEnquireFromModal={(carName) => {
            setTvPrefilledModel(carName);
            setSelectedTvCar(null);
            scrollToTarget('#sell-exchange');
          }}
          onBookTestDrive={addEnquiry}
        />

        <AdminLoginModal
          open={loginModalOpen}
          onClose={() => setLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      </div>
    );
  }

  /* =========================================================
     SALES LANDING PAGE VIEW
  ========================================================= */
  const switchChannel = (channel) => {
    setActiveTab(channel);
    const fleetEl = document.getElementById('fleet');
    if (fleetEl) {
      fleetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestQuote = (carName) => {
    setPreselectedVehicle(carName);
    setSelectedCar(null);
    const quoteEl = document.getElementById('new-car-quote');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const topChannels = [
    {
      key: 'arena',
      label: 'Arena',
      dotColor: '#E31B23',
      active: activeTab === 'arena',
      onClick: () => switchChannel('arena'),
    },
    {
      key: 'nexa',
      label: 'Nexa',
      dotColor: '#CBD5E1',
      active: activeTab === 'nexa',
      onClick: () => switchChannel('nexa'),
    },
    {
      key: 'true-value',
      label: 'True Value',
      dotColor: '#E31B23',
      active: false,
      onClick: () => navigateToTrueValue(''),
    },
  ];

  const navLinks = [
    { label: 'Cars', href: '#fleet' },
    { label: 'Offers & Finance', href: '#offers' },
    { label: 'Why ABT Maruti', href: '#why-abt' },
    { label: 'Showrooms', href: '#showrooms' },
    {
      label: 'True Value',
      href: '#true-value',
      onClick: () => navigateToTrueValue(''),
    },
  ];

  const mobileNavLinks = [
    { label: 'Arena & Nexa Cars', href: '#fleet' },
    { label: 'Offers & Finance', href: '#offers' },
    { label: 'Why ABT Maruti', href: '#why-abt' },
    { label: 'Showrooms & Service', href: '#showrooms' },
    {
      label: 'True Value Pre-Owned',
      href: '#true-value',
      accent: 'red',
      onClick: () => navigateToTrueValue(''),
    },
  ];

  return (
    <div>
      <TopUtilityBar
        channels={topChannels}
        adminLabel={isAdminAuthenticated ? 'Admin Panel' : 'Admin Login'}
        onAdminClick={handleOpenAdmin}
        phoneDisplay={content.siteContact.phone}
        phoneHref={phoneHref}
      />

      <Navbar
        brandHref="#home"
        brandAlt="ABT Maruti Dealership"
        navLinks={navLinks}
        desktopCta={{
          label: 'Book a Test Drive',
          href: '#new-car-quote',
          variant: 'blue',
        }}
        mobileMenuTitle="Menu"
        mobileNavLinks={mobileNavLinks}
        mobileCta={{
          label: 'Book a Test Drive',
          href: '#new-car-quote',
          variant: 'blue',
        }}
        phoneDisplay={content.siteContact.phone}
        phoneHref={phoneHref}
      />

      <main>
        <HeroSlider
          slides={content.heroSlides}
          onSwitchChannel={switchChannel}
        />
        <FleetSection
          arenaCars={content.arenaCars}
          nexaCars={content.nexaCars}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onOpenDetails={setSelectedCar}
          onSelectQuote={handleRequestQuote}
          onOpenTrueValue={() => navigateToTrueValue('')}
        />
        <OffersCalculator
          offers={content.offers}
          emiConfig={content.emiConfig}
          onOpenTrueValue={(hash) => navigateToTrueValue(hash)}
        />
        <WhyAbtSection
          advantages={content.advantages}
          testimonials={content.testimonials}
        />
        <ShowroomsSection showrooms={content.showrooms} />
        <DualEnquirySection
          preselectedVehicle={preselectedVehicle}
          vehicleOptions={vehicleDropdownOptions}
          onSubmitEnquiry={addEnquiry}
        />
      </main>

      <Footer
        brandTitle={content.siteContact.brandTitle}
        brandDescription={content.siteContact.brandDescription}
        channels={[
          { label: 'Maruti Suzuki Arena', href: '#fleet' },
          { label: 'NEXA Premium Range', href: '#fleet' },
          {
            label: 'True Value Pre-Owned',
            href: '#true-value',
            onClick: () => navigateToTrueValue(''),
          },
        ]}
        thirdColumnTitle="Tools & Support"
        thirdColumnLinks={[
          { label: 'Offers & EMI Calculator', href: '#offers' },
          { label: 'Showrooms & Service', href: '#showrooms' },
          { label: 'Book a Test Drive', href: '#new-car-quote' },
        ]}
        contactEmail={content.siteContact.email}
        phoneDisplay={content.siteContact.phone}
        socialLinks={footerSocialLinks}
        copyrightText={content.siteContact.copyrightText}
        adminLabel="Admin Portal"
        onAdminClick={handleOpenAdmin}
        secondaryBottomLink={{
          label: 'True Value',
          href: '#true-value',
          onClick: () => navigateToTrueValue(''),
        }}
      />

      <CarDetailsModal
        car={selectedCar}
        onClose={() => setSelectedCar(null)}
        onRequestQuote={handleRequestQuote}
      />

      <AdminLoginModal
        open={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
