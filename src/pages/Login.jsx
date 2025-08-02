import React from 'react'
import { useState } from 'react';
import LoginPage from "../components/LoginPage.jsx"

function Login() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('find-rooms');

  const handleLogin = (credentials) => {
    // Simple validation - in real app, this would be an API call
    if (credentials.email && credentials.password) {
      setIsLoggedIn(true);
    } else {
      alert('Please enter valid credentials');
    }
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation activeTab={activeTab} onTabChange={handleTabChange} />
      <Dashboard activeTab={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}

export default Login;