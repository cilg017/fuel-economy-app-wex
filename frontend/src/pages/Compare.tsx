import React, { useState } from 'react';
import { useCarContext } from '../context/CarContext';
import { Car } from '../types';

const Compare: React.FC = () => {
  const { cars } = useCarContext();
  const [selectedCar1, setSelectedCar1] = useState<Car | null>(null);
  const [selectedCar2, setSelectedCar2] = useState<Car | null>(null);

  const handleChange = (index: number, carName: string) => {
    const car = cars.find((c) => c['car name'] === carName);
    if (!car) return;
    index === 1 ? setSelectedCar1(car) : setSelectedCar2(car);
  };

  const renderDetailRow = (label: string, key: keyof Car) => (
    <tr className="border-b last:border-none">
      <td className="py-2 font-medium text-left">{label}</td>
      <td className="py-2 text-center">{selectedCar1?.[key] ?? '-'}</td>
      <td className="py-2 text-center">{selectedCar2?.[key] ?? '-'}</td>
    </tr>
  );

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Compare Vehicles</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block mb-1 font-semibold">Select First Car:</label>
          <select
            onChange={(e) => handleChange(1, e.target.value)}
            value={selectedCar1?.['car name'] ?? ''}
            className="w-full p-2 border rounded bg-white dark:bg-gray-800 dark:text-white"
          >
            <option value="">-- Select --</option>
            {cars.map((car, i) => (
              <option key={i} value={car['car name']}>
                {car['car name']}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-semibold">Select Second Car:</label>
          <select
            onChange={(e) => handleChange(2, e.target.value)}
            value={selectedCar2?.['car name'] ?? ''}
            className="w-full p-2 border rounded bg-white dark:bg-gray-800 dark:text-white"
          >
            <option value="">-- Select --</option>
            {cars.map((car, i) => (
              <option key={i} value={car['car name']}>
                {car['car name']}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse rounded shadow-md bg-white dark:bg-gray-900">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-700">
              <th className="py-2 text-left">Attribute</th>
              <th className="py-2 text-center">{selectedCar1?.['car name'] ?? 'Car 1'}</th>
              <th className="py-2 text-center">{selectedCar2?.['car name'] ?? 'Car 2'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {renderDetailRow('MPG', 'mpg')}
            {renderDetailRow('Cylinders', 'cylinders')}
            {renderDetailRow('Displacement', 'displacement')}
            {renderDetailRow('Horsepower', 'horsepower')}
            {renderDetailRow('Weight', 'weight')}
            {renderDetailRow('Acceleration', 'acceleration')}
            {renderDetailRow('Model Year', 'model year')}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Compare;
