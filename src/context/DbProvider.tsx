import React, { createContext, useContext } from 'react';

interface DbContextValue {
  ready: boolean;
  error: string | null;
}

const DbContext = createContext<DbContextValue>({
  ready: true,
  error: null,
});

export const DbProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  // 👇 Por ahora asumimos que la DB “está lista” y no hacemos nada con SQLite
  return (
    <DbContext.Provider value={{ ready: true, error: null }}>
      {children}
    </DbContext.Provider>
  );
};

export function useDbStatus() {
  return useContext(DbContext);
}
