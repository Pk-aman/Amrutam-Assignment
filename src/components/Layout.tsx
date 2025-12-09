// components/Layout.tsx
import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import IngredientsList from './IngredientsList';
import AddIngredients from './AddIngredients';
import type { ViewType } from '../types/navigation';

const Layout: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('ingredients-list');

  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
    console.log('Current view changed to:', view);
  };

  const handleNavigateToAddIngredients = () => {
    console.log('Navigating to Add Ingredients');
    setCurrentView('ingredients-add');
  };

  const renderContent = () => {
    console.log('Rendering view:', currentView);
    
    if (currentView === 'ingredients-list') {
      return <IngredientsList onNavigateToAdd={handleNavigateToAddIngredients} />;
    }
    
    if (currentView === 'ingredients-add') {
      return <AddIngredients />;
    }
    
    // For all other views, show IngredientsList with navigation
    return <IngredientsList onNavigateToAdd={handleNavigateToAddIngredients} />;
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <div className="flex gap-4 mt-5">
        <Sidebar currentView={currentView} onNavigate={handleNavigate} />
        <div className="flex-1">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Layout;
