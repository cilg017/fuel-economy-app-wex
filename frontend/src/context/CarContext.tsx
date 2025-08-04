import React, { createContext, useContext, useEffect, useState } from 'react';
import { Car } from '../types';

interface CarContextValue {
  cars: Car[];
  filteredCars: Car[];
  filters: Record<string, string[]>;
  selectedFilters: Record<string, Set<string>>;
  setSelectedFilters: React.Dispatch<React.SetStateAction<Record<string, Set<string>>>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  loading: boolean;
  error: string | null;
  resetFilters: () => void;
}

const CarContext = createContext<CarContextValue | undefined>(undefined);

export const CarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cars, setCars] = useState<Car[]>([]);
  const [filteredCars, setFilteredCars] = useState<Car[]>([]);
  const [filters, setFilters] = useState<Record<string, string[]>>({});
  const [selectedFilters, setSelectedFilters] = useState<Record<string, Set<string>>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const apiUrl = 'http://localhost:3001/api/vehicles';

  useEffect(() => {
    fetch(apiUrl)
      .then(res => res.json())
      .then((data: Car[]) => {
        setCars(data);
        setFilteredCars(data);
        // generate filters options per category
        // TODO: update type to use Carfilters interface
        const allFilters: Record<string, string[]> = {
          cylinders: Array.from(new Set(data.map(car => car.cylinders))).sort(),
          mpg: Array.from(new Set(data.map(car => car.mpg))).sort(),
          displacement: Array.from(new Set(data.map(car => car.displacement))).sort(),
          horsepower: Array.from(new Set(data.map(car => car.horsepower))).sort(),
          weight: Array.from(new Set(data.map(car => car.weight))).sort(),
          acceleration: Array.from(new Set(data.map(car => car.acceleration))).sort(),
          'model year': Array.from(new Set(data.map(car => car['model year']))).sort(),
        };
        setFilters(allFilters);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError('Failed to fetch car data');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = [...cars];

    // Apply filter dropdowns
    Object.entries(selectedFilters).forEach(([key, selectedSet]) => {
      if (selectedSet.size > 0) {
        result = result.filter(car => selectedSet.has(car[key]));
      }
    });

    // Apply car name search
    if (searchQuery.trim() !== '') {
      const lower = searchQuery.trim().toLowerCase();
      result = result.filter(car =>
        car['car name'].toLowerCase().includes(lower)
      );
    }

    setFilteredCars(result);
  }, [cars, selectedFilters, searchQuery]);

  const resetFilters = () => {
    setSelectedFilters({});
    setSearchQuery('');
  };

  return (
    <CarContext.Provider
      value={{
        cars,
        filteredCars,
        filters,
        selectedFilters,
        setSelectedFilters,
        searchQuery,
        setSearchQuery,
        loading,
        error,
        resetFilters,
      }}
    >
      {children}
    </CarContext.Provider>
  );
};

export const useCarContext = () => {
  const context = useContext(CarContext);
  if (!context) throw new Error('useCarContext must be used within a CarProvider');
  return context;
};
