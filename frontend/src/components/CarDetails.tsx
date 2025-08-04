import React from 'react';
import { Car } from '../types';

interface CarDetailsProps {
  car: Car;
}

const CarDetails: React.FC<CarDetailsProps> = ({ car }) => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 px-4 py-6">
      <div className="max-w-xl mx-auto bg-white dark:bg-gray-900 shadow-md rounded-lg">
        <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white px-6 pt-6">
          {car['car name']}
        </h1>
        <table className="w-full table-auto border-collapse px-6 pb-6">
          <tbody>
            <tr className="border-b border-gray-300 dark:border-gray-700">
              <td className="py-2 px-6 font-semibold text-gray-700 dark:text-gray-300">MPG</td>
              <td className="py-2 px-6 text-gray-900 dark:text-white">{car.mpg}</td>
            </tr>
            <tr className="border-b border-gray-300 dark:border-gray-700">
              <td className="py-2 px-6 font-semibold text-gray-700 dark:text-gray-300">Cylinders</td>
              <td className="py-2 px-6 text-gray-900 dark:text-white">{car.cylinders}</td>
            </tr>
            <tr className="border-b border-gray-300 dark:border-gray-700">
              <td className="py-2 px-6 font-semibold text-gray-700 dark:text-gray-300">Displacement</td>
              <td className="py-2 px-6 text-gray-900 dark:text-white">{car.displacement}</td>
            </tr>
            <tr className="border-b border-gray-300 dark:border-gray-700">
              <td className="py-2 px-6 font-semibold text-gray-700 dark:text-gray-300">Horsepower</td>
              <td className="py-2 px-6 text-gray-900 dark:text-white">{car.horsepower}</td>
            </tr>
            <tr className="border-b border-gray-300 dark:border-gray-700">
              <td className="py-2 px-6 font-semibold text-gray-700 dark:text-gray-300">Weight</td>
              <td className="py-2 px-6 text-gray-900 dark:text-white">{car.weight}</td>
            </tr>
            <tr className="border-b border-gray-300 dark:border-gray-700">
              <td className="py-2 px-6 font-semibold text-gray-700 dark:text-gray-300">Acceleration</td>
              <td className="py-2 px-6 text-gray-900 dark:text-white">{car.acceleration}</td>
            </tr>
            <tr>
              <td className="py-2 px-6 font-semibold text-gray-700 dark:text-gray-300">Model Year</td>
              <td className="py-2 px-6 text-gray-900 dark:text-white">{car['model year']}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CarDetails;
