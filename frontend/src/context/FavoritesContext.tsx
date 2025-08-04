import React, { createContext, useContext } from 'react';
import { useFavorites } from '../hooks/useFavorites';

const FavoritesContext = createContext<ReturnType<typeof useFavorites> | null>(null);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const favorite = useFavorites();
  return <FavoritesContext.Provider value={favorite}>{children}</FavoritesContext.Provider>;
};

export const useFavoritesContext = () => {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavoritesContext must be used within FavoritesProvider');
  return context;
};