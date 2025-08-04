import React, { useState } from 'react';
import { useCarContext } from '../context/CarContext';
import { useFavoritesContext } from '../context/FavoritesContext';
import { useNavigate } from 'react-router-dom';

const DataTable = () => {
  const { filteredCars } = useCarContext();
  const { addFavorite, removeFavorite, isFavorite } = useFavoritesContext();
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const navigate = useNavigate();

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const handleFavoriteClick = (e: React.MouseEvent, carName: string) => {
    // Prevent nav to details page
    e.stopPropagation();
    isFavorite(carName) ? removeFavorite(carName) : addFavorite(carName);
  };

  const sortedData = [...filteredCars].sort((a, b) => {
    if (!sortKey) return 0;

    const aVal = String(a[sortKey] ?? '').toLowerCase();
    const bVal = String(b[sortKey] ?? '').toLowerCase();

    return sortOrder === 'asc'
      ? aVal < bVal ? -1 : aVal > bVal ? 1 : 0
      : bVal < aVal ? -1 : bVal > aVal ? 1 : 0;
  });

  return (
    <div className="max-h-[600px] overflow-y-auto border border-gray-300 rounded">
      <table className="w-full border-collapse">
        <thead className="bg-gray-100 sticky top-0 z-10">
          <tr>
            <th className="w-10"></th>
            {[
              'mpg', 'cylinders', 'displacement', 'horsepower',
              'weight', 'acceleration', 'model year', 'car name',
            ].map((header) => (
              <th
                key={header}
                onClick={() => handleSort(header)}
                className="cursor-pointer text-left px-4 py-2 text-sm font-medium text-gray-700 hover:underline border-b border-gray-300"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((car, index) => {
            const carName = car['car name'];
            const isFav = isFavorite(carName);

            return (
              <tr
                key={index}
                className={`border-t 
                  ${index % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50 dark:bg-gray-800'}
                  hover:bg-gray-100 dark:hover:bg-gray-700
                  transition-colors text-gray-700 dark:text-gray-300`}
                onClick={() => navigate(`/vehicles/${encodeURIComponent(carName)}`)}
              >
                {/* Star button to toggle favorite */}
                <td className="px-2 text-center" onClick={(e) => handleFavoriteClick(e, carName)}>
                  <button
                    className="text-yellow-500 text-xl hover:scale-110 transition-transform"
                    title={isFav ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    {isFav ? '★' : '☆'}
                  </button>
                </td>

                {/* Car attributes */}
                <td className="px-4 py-2">{car.mpg}</td>
                <td className="px-4 py-2">{car.cylinders}</td>
                <td className="px-4 py-2">{car.displacement}</td>
                <td className="px-4 py-2">{car.horsepower}</td>
                <td className="px-4 py-2">{car.weight}</td>
                <td className="px-4 py-2">{car.acceleration}</td>
                <td className="px-4 py-2">{car['model year']}</td>
                <td className="px-4 py-2">{carName}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
