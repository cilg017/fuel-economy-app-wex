import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Car } from '../types';
import CarDetails from '../components/CarDetails';

export default function CarDetail() {
  const { name } = useParams<{ name: string }>();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCar = async () => {
      if (!name) return;
      try {
        const res = await fetch(`http://localhost:3001/api/vehicles/${encodeURIComponent(name)}`);
        if (!res.ok) {
          throw new Error('Vehicle not found');
        }
        const data: Car = await res.json();
        setCar(data);
      } catch (err) {
        console.error('Failed to fetch car data', err);
        setCar(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [name]);

  if (loading) return <div className="p-4">Loading...</div>;
  if (!car) return <div className="p-4 text-red-500">Car not found.</div>;

  return (
    <div className="pt-20">
      <CarDetails car={car} />
    </div>
  );
}
