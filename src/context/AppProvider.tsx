import React, { createContext, useContext, useState } from 'react';
import type { AppState } from './types';

const AppContext = createContext<{
  state: AppState;
  setTheme: (theme: AppState['theme']) => void;
}>({
  state: { theme: 'light' },
  setTheme: () => {},
});

export const AppProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [state, setState] = useState<AppState>({ theme: 'light' });

  function setTheme(theme: AppState['theme']) {
    setState((prev) => ({ ...prev, theme }));
  }

  return (
    <AppContext.Provider value={{ state, setTheme }}>
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  return useContext(AppContext);
}
