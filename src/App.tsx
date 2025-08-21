import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import AuthModal from './components/AuthModal';
import VerificationSection from './components/VerificationSection';
import Footer from './components/Footer';

function App() {
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; type: 'login' | 'signup' }>({
    isOpen: false,
    type: 'login'
  });

  const openAuthModal = (type: 'login' | 'signup') => {
    setAuthModal({ isOpen: true, type });
  };

  const closeAuthModal = () => {
    setAuthModal({ isOpen: false, type: 'login' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Navbar onOpenAuth={openAuthModal} />
      <HeroSection onGetStarted={() => openAuthModal('signup')} />
      <FeaturesSection />
      <VerificationSection />
      <Footer />
      
      <AuthModal
        isOpen={authModal.isOpen}
        type={authModal.type}
        onClose={closeAuthModal}
        onSwitchType={(type) => setAuthModal({ isOpen: true, type })}
      />
    </div>
  );
}

export default App;