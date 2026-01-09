
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './components/Home';
import About from './components/About';
import Auth from './components/Auth';
import ProfileSetup from './components/ProfileSetup';
import Catalog from './components/Catalog';
import TryOnRoom from './components/TryOnRoom';
import { Step, UserProfile, Garment, User, TryOnHistoryItem, TryOnResult } from './types';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.HOME);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    height: '',
    weight: '',
    photoUrl: ''
  });
  const [outfit, setOutfit] = useState<Garment[]>([]);
  const [history, setHistory] = useState<TryOnHistoryItem[]>([]);

  const navigateTo = (step: Step) => {
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuth = (user: User) => {
    setCurrentUser(user);
    navigateTo(userProfile.photoUrl ? Step.CATALOG : Step.PROFILE);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setHistory([]);
    navigateTo(Step.HOME);
  };

  const handleProfileComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    navigateTo(Step.CATALOG);
  };

  const handleGarmentSelect = (garment: Garment) => {
    if (!currentUser) {
      navigateTo(Step.LOGIN);
      return;
    }

    if (!outfit.find(g => g.id === garment.id)) {
      setOutfit(prev => [...prev, garment]);
    }

    if (!userProfile.photoUrl) {
      navigateTo(Step.PROFILE);
    } else {
      navigateTo(Step.TRY_ON);
    }
  };

  const handleRemoveGarment = (id: string) => {
    setOutfit(prev => prev.filter(g => g.id !== id));
  };

  const handleSaveToHistory = (result: TryOnResult, currentOutfit: Garment[]) => {
    const newItem: TryOnHistoryItem = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      result,
      outfit: [...currentOutfit]
    };
    setHistory(prev => [newItem, ...prev]);
  };

  const handleRemoveHistoryItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const renderContent = () => {
    switch (currentStep) {
      case Step.HOME:
        return <Home onStart={() => navigateTo(currentUser ? (userProfile.photoUrl ? Step.CATALOG : Step.PROFILE) : Step.LOGIN)} />;
      case Step.ABOUT:
        return <About />;
      case Step.LOGIN:
        return <Auth mode="login" onAuth={handleAuth} onSwitch={(m) => navigateTo(m === 'signup' ? Step.SIGNUP : Step.LOGIN)} />;
      case Step.SIGNUP:
        return <Auth mode="signup" onAuth={handleAuth} onSwitch={(m) => navigateTo(m === 'signup' ? Step.SIGNUP : Step.LOGIN)} />;
      case Step.PROFILE:
        return (
          <ProfileSetup 
            initialProfile={userProfile} 
            onComplete={handleProfileComplete} 
          />
        );
      case Step.CATALOG:
        return (
          <Catalog 
            onSelect={handleGarmentSelect} 
            history={history} 
            onRemoveHistory={handleRemoveHistoryItem}
          />
        );
      case Step.TRY_ON:
        return (
          <TryOnRoom 
            user={userProfile} 
            outfit={outfit} 
            onBack={() => navigateTo(Step.CATALOG)} 
            onRemoveGarment={handleRemoveGarment}
            onAddMore={() => navigateTo(Step.CATALOG)}
            onSaveToHistory={handleSaveToHistory}
          />
        );
      default:
        return <Home onStart={() => navigateTo(Step.LOGIN)} />;
    }
  };

  return (
    <Layout 
      activeStep={currentStep} 
      onNavigate={navigateTo} 
      user={currentUser}
      onLogout={handleLogout}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
