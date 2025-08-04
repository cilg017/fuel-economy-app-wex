// src/pages/Trends.tsx
import React from 'react';
import { useCarContext } from '../context/CarContext';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
} from 'recharts';

const Trends = () => {
  const { cars } = useCarContext();

  // Group by model year and compute average MPG
  const mpgByYear: Record<string, { year: string; total: number; count: number }> = {};
  cars.forEach(car => {
    const year = String(car['model year']);
    if (!mpgByYear[year]) {
      mpgByYear[year] = { year, total: 0, count: 0 };
    }
    mpgByYear[year].total += Number(car.mpg);
    mpgByYear[year].count += 1;
  });

  const avgMpgData = Object.values(mpgByYear).map(({ year, total, count }) => ({
    year,
    avgMpg: parseFloat((total / count).toFixed(2)),
  }));

  // Count how many cars have each cylinder count
  const cylindersCount: Record<number, number> = {};
  cars.forEach(car => {
    const cyl = car.cylinders;
    cylindersCount[cyl] = (cylindersCount[cyl] || 0) + 1;
  });

  const cylinderData = Object.entries(cylindersCount).map(([cyl, count]) => ({
    cylinders: cyl,
    count,
  }));

  // Calculate average MPG by cylinder count
  const mpgByCylinders: Record<number, { total: number; count: number }> = {};
  cars.forEach(car => {
    const cyl = car.cylinders;
    if (!mpgByCylinders[cyl]) {
      mpgByCylinders[cyl] = { total: 0, count: 0 };
    }
    mpgByCylinders[cyl].total += Number(car.mpg);
    mpgByCylinders[cyl].count += 1;
  });

  const avgMpgByCylinders = Object.entries(mpgByCylinders)
    .map(([cyl, { total, count }]) => ({
      cylinders: cyl,
      avgMpg: parseFloat((total / count).toFixed(2)),
    }))
    .sort((a, b) => Number(a.cylinders) - Number(b.cylinders)); // sort by cylinders ascending

  return (
    <div className="p-6 space-y-12">
      <h1 className="text-3xl font-bold mb-6">Vehicle Trends</h1>

      {/* Average MPG by Year */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Average MPG by Model Year</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={avgMpgData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="avgMpg" stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Cylinder Distribution */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Number of Cars by Cylinder Count</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={cylinderData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="cylinders" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Average MPG by Cylinders */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Average MPG by Cylinder Count</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={avgMpgByCylinders}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="cylinders" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="avgMpg" fill="#f97316" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Trends;
