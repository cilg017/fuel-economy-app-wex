export interface Car {
  mpg: string;
  cylinders: string;
  displacement: string;
  horsepower: string;
  weight: string;
  acceleration: string;
  'model year': string;
  'car name': string;
}

export interface CarFilters {
  mpg: string[];
  cylinders: string[];
  displacement: string[];
  horsepower: string[];
  weight: string[];
  acceleration: string[];
  'model year': string[];
  'car name': string[];
}

export interface CarContextValue {
  cars: Car[];
  filteredCars: Car[];
  filters: CarFilters;
  loading: boolean;
  error: string | null;
}