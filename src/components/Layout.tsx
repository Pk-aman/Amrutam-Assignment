import React, { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import IngredientsList from "./IngredientsList";
import AddIngredients from "./AddIngredients";
import type { ViewType } from "../types/navigation";

const Layout: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>("ingredients-list");

  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
    console.log("Current view changed to:", view);
  };

  const handleNavigateToAddIngredients = () => {
    console.log("Navigating to Add Ingredients");
    setCurrentView("ingredients-add");
  };

  const handleAddIngredientSuccess = () => {
    console.log("Ingredient added, navigating back to list");
    setCurrentView("ingredients-list");
  };

  const renderContent = () => {
    console.log("Rendering view:", currentView);

    if (currentView === "ingredients-list") {
      return (
        <IngredientsList onNavigateToAdd={handleNavigateToAddIngredients} />
      );
    }

    if (currentView === "ingredients-add") {
      return <AddIngredients onSuccess={handleAddIngredientSuccess} />;
    }

    // For all other views, show IngredientsList with navigation
    return <IngredientsList onNavigateToAdd={handleNavigateToAddIngredients} />;
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <div className="flex gap-4 mt-5 px-4">
        <div className="flex-shrink-0">
          <Sidebar currentView={currentView} onNavigate={handleNavigate} />
        </div>
        <div className="flex-1 min-w-0 overflow-hidden">{renderContent()}</div>
      </div>
    </div>
  );
};

export default Layout;
