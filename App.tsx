import React, { useState, useEffect } from 'react';
import { Screen, AppNotification } from './types';
import { supabase } from './lib/supabaseClient';

import ScreenSplash from './components/ScreenSplash';
import ScreenRoleSelection from './components/ScreenRoleSelection';
import ScreenHome from './components/ScreenHome';
import ScreenListing from './components/ScreenListing';
import ScreenTracking from './components/ScreenTracking';
import ScreenMessages from './components/ScreenMessages';
import ScreenOwnerDashboard from './components/ScreenOwnerDashboard';
import ScreenAboutUs from './components/ScreenAboutUs';
import ScreenLogin from './components/ScreenLogin';

const AnimatedBackground: React.FC = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
    <div 
      className="neon-blob animate-float-1 bg-[#d91b1b]" 
      style={{ width: '40vw', height: '40vw', top: '-10%', right: '-5%' }} 
    />
    <div 
      className="neon-blob animate-float-2 bg-[#ffcc00]" 
      style={{ width: '50vw', height: '50vw', bottom: '-15%', left: '-10%' }} 
    />
    <div 
      className="neon-blob animate-float-1 bg-[#f58220]" 
      style={{ width: '35vw', height: '35vw', top: '30%', left: '10%', opacity: 0.1 }} 
    />
  </div>
);

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.SPLASH);
  const [targetScreen, setTargetScreen] = useState<Screen>(Screen.HOME);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  // 🔹 Verifica sessão ativa e autenticação via Supabase
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setCurrentScreen(Screen.HOME);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setCurrentScreen(Screen.HOME);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    setNotifications([
      {
        id: 'sys-1',
        type: 'SYSTEM',
        title: 'Bem-vindo ao ArrendaSó',
        description: 'O seu perfil foi verificado com sucesso. Já pode começar a explorar imóveis em Luanda.',
        time: 'Agora',
        read: false
      },
      {
        id: 'sys-2',
        type: 'SYSTEM',
        title: 'Dica de Segurança',
        description: 'Nunca efetue pagamentos de sinal sem visitar o imóvel e verificar a documentação.',
        time: 'Há 2h',
        read: false
      }
    ]);
  }, []);

  const handleRoleSelect = (screen: Screen) => {
    setTargetScreen(screen);
    setCurrentScreen(Screen.LOGIN);
  };

  const handleSelectProperty = (id: string) => {
    setSelectedPropertyId(id);
    setCurrentScreen(Screen.LISTING);
  };

  const addNotification = (notif: Omit<AppNotification, 'id' | 'time' | 'read'>) => {
    const newNotif: AppNotification = {
      ...notif,
      id: Math.random().toString(36).substr(2, 9),
      time: 'Agora',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markRead = (id?: string) => {
    if (id) {
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } else {
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.SPLASH:
        return <ScreenSplash onStart={() => setCurrentScreen(Screen.ROLE_SELECTION)} />;
      case Screen.ROLE_SELECTION:
        return <ScreenRoleSelection onNavigate={handleRoleSelect} onNavigateDirect={setCurrentScreen} />;
      case Screen.LOGIN:
        return (
          <ScreenLogin 
            onLoginSuccess={() => setCurrentScreen(targetScreen)} 
            onBack={() => setCurrentScreen(Screen.ROLE_SELECTION)} 
          />
        );
      case Screen.HOME:
        return <ScreenHome onNavigate={setCurrentScreen} onSelectProperty={handleSelectProperty} notifications={notifications} onMarkRead={markRead} />;
      case Screen.LISTING:
        return <ScreenListing propertyId={selectedPropertyId} onNavigate={setCurrentScreen} onRentSuccess={addNotification} />;
      case Screen.TRACKING:
        return <ScreenTracking onNavigate={setCurrentScreen} />;
      case Screen.MESSAGES:
        return <ScreenMessages onNavigate={setCurrentScreen} notifications={notifications} onMarkRead={markRead} />;
      case Screen.OWNER_DASHBOARD:
        return <ScreenOwnerDashboard onNavigate={setCurrentScreen} notifications={notifications} onMarkRead={markRead} />;
      case Screen.ABOUT_US:
        return <ScreenAboutUs onNavigate={setCurrentScreen} />;
      default:
        return <ScreenSplash onStart={() => setCurrentScreen(Screen.ROLE_SELECTION)} />;
    }
  };

  return (
    <div className="app-container">
      <AnimatedBackground />
      <div className="h-full w-full relative overflow-hidden bg-transparent z-10">
        {renderScreen()}
      </div>
    </div>
  );
};

export default App;
