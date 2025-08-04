import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard.tsx';
import About from './pages/About.tsx';
import './index.css';
import CarDetail from './pages/Details.tsx';
import { CarProvider } from './context/CarContext.tsx';
import { FavoritesProvider } from './context/FavoritesContext.tsx';
import Compare from './pages/Compare.tsx';
import Trends from './pages/Trends.tsx';
import NavBar from './components/NavBar';
import Favorites from './pages/Favorites.tsx';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <FavoritesProvider>
      <CarProvider>
        <BrowserRouter>
          <NavBar />
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/vehicles/:name" element={<CarDetail />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/trends" element={<Trends />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </BrowserRouter>
      </CarProvider>
    </FavoritesProvider>
  </React.StrictMode>
);
