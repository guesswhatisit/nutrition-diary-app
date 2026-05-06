import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Navigation from './components/Navigation/Navigation';
import Diary from './components/Diary/Diary';
import Analytics from './components/Analytics/Analytics';
import Items from './components/Items/Items';
import Films from './components/Films/Films';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('diary');

  const renderContent = () => {
    switch (activeTab) {
      case 'diary':
        return <Diary />;
      case 'analytics':
        return <Analytics />;
      case 'items':
        return <Items />;
      case 'films':
        return <Films />;
      default:
        return <Diary />;
    }
  };

  return (
    <AppProvider>
      <div className="app">
        <div className="app-content">
          {renderContent()}
        </div>
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </AppProvider>
  );
}

export default App;