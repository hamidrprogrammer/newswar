// App.tsx
import React, { useState, useEffect } from 'react';
import "./sentry"; // Must come before React or anything else

import AppRouter from './AppRouter';
import Toast from './lib/shared/components/Toast/Toast';

const App: React.FC = () => {
  
 
  return (
    <>
      <Toast /> 
      <AppRouter />
    </>
  );
};

export default App;


