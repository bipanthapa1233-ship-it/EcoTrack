import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import EnergyTracker from './components/EnergyTracker';
import Settings from './components/Settings';
import Login from './components/Login';
import Signup from './components/Signup';

type PageType = 'dashboard' | 'tracker' | 'settings' | 'login' | 'signup';

interface AuthState {
  isLoggedIn: boolean;
  email: string | null;
  name: string | null;
}

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('login');
  const [authState, setAuthState] = useState<AuthState>({
    isLoggedIn: false,
    email: null,
    name: null,
  });

  // Check for existing session on mount
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const email = localStorage.getItem('userEmail');
    const name = localStorage.getItem('userName');

    if (isLoggedIn && email) {
      setAuthState({
        isLoggedIn: true,
        email,
        name,
      });
      setCurrentPage('dashboard');
    }
  }, []);

  const handleLogin = (email: string) => {
    setAuthState({
      isLoggedIn: true,
      email,
      name: email.split('@')[0],
    });
    setCurrentPage('dashboard');
  };

  const handleSignup = (email: string, name: string) => {
    setAuthState({
      isLoggedIn: true,
      email,
      name,
    });
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    setAuthState({
      isLoggedIn: false,
      email: null,
      name: null,
    });
    setCurrentPage('login');
  };

  const renderPage = () => {
    // If not logged in, show auth pages
    if (!authState.isLoggedIn) {
      if (currentPage === 'signup') {
        return (
          <Signup
            onSignup={handleSignup}
            onSwitchToLogin={() => setCurrentPage('login')}
          />
        );
      }
      return (
        <Login
          onLogin={handleLogin}
          onSwitchToSignup={() => setCurrentPage('signup')}
        />
      );
    }

    // If logged in, show app pages
    switch (currentPage) {
      case 'tracker':
        return <EnergyTracker />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="App">
      {authState.isLoggedIn && (
        <Header
          currentPage={currentPage as 'dashboard' | 'tracker' | 'settings'}
          setCurrentPage={(page) => setCurrentPage(page)}
          userName={authState.name}
          onLogout={handleLogout}
        />
      )}
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;

