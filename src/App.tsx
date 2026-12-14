import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import OverviewSection from './components/OverviewSection';
import LocationSection from './components/LocationSection';
import SitePlanSection from './components/SitePlanSection';
import UnitTypesSection from './components/UnitTypesSection';
import RegistrationSection from './components/RegistrationSection';
import Footer from './components/Footer';
import PromoPopup from './components/PromoPopup';
import { UnitTypeId } from './data/projectData';

const POPUP_HIDE_KEY = 'honorsville_promo_hide_date';

export default function App() {
  const [selectedUnitType, setSelectedUnitType] = useState<UnitTypeId>('84A');
  const [registerType, setRegisterType] = useState<UnitTypeId | 'ALL'>('84A');
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    try {
      const today = new Date().toISOString().slice(0, 10);
      const hiddenDate = localStorage.getItem(POPUP_HIDE_KEY);
      if (hiddenDate !== today) {
        setIsPopupOpen(true);
      }
    } catch {
      setIsPopupOpen(true);
    }
  }, []);

  const handleClosePopup = (hideForToday = false) => {
    if (hideForToday) {
      try {
        const today = new Date().toISOString().slice(0, 10);
        localStorage.setItem(POPUP_HIDE_KEY, today);
      } catch {
        // ignore storage errors
      }
    }
    setIsPopupOpen(false);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRegisterWithType = (typeId: UnitTypeId) => {
    setRegisterType(typeId);
    scrollToSection('register');
  };

  const handleNavigateRegister = () => {
    scrollToSection('register');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF4E4] text-[#241B0E]">
      <Navbar onNavigateRegister={handleNavigateRegister} />
      <main className="flex-1">
        <HeroSection onNavigateRegister={handleNavigateRegister} />
        <OverviewSection />
        <LocationSection />
        <SitePlanSection />
        <UnitTypesSection
          selectedType={selectedUnitType}
          onSelectType={setSelectedUnitType}
          onRegisterWithType={handleRegisterWithType}
        />
        <RegistrationSection
          preferredType={registerType}
          onChangePreferredType={setRegisterType}
        />
      </main>
      <Footer />
      <PromoPopup
        isOpen={isPopupOpen}
        onClose={handleClosePopup}
        onNavigateRegister={handleNavigateRegister}
      />
    </div>
  );
}
