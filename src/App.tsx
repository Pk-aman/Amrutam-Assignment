// App.tsx
import React from "react";
import Layout from "./components/Layout";
import IngredientsProvider from "./context/IngredientsProvider";

const App: React.FC = () => {
  return (
    <IngredientsProvider>
      <Layout />
    </IngredientsProvider>
  );
};

export default App;
