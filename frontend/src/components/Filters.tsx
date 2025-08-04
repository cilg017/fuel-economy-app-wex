import React, { useState } from 'react';
import { useCarContext } from '../context/CarContext';

const Filters = () => {
  const {
    filters,
    selectedFilters,
    setSelectedFilters,
    setSearchQuery,
    resetFilters,
  } = useCarContext();

  const [searchTerm, setSearchTerm] = useState('');
  // Track which categories are open (expanded)
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({});

  const toggleCategory = (category: string) => {
    setOpenCategories(prev => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const handleCheckboxChange = (category: string, option: string) => {
    setSelectedFilters(prev => {
      const selectedSet = new Set(prev[category] ?? []);
      if (selectedSet.has(option)) {
        selectedSet.delete(option);
      } else {
        selectedSet.add(option);
      }
      return {
        ...prev,
        [category]: selectedSet,
      };
    });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    setSearchQuery(value);
  };

  const resetAll = () => {
    resetFilters();
    setSearchTerm('');
    setSearchQuery('');
    setOpenCategories({});
  };

  return (
    <div className="h-full space-y-6 bg-white dark:bg-gray-900 p-4 rounded border border-gray-300 dark:border-gray-700">
      {/* Search Input */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        <label
          htmlFor="search"
          className="block text-sm font-medium mb-2"
        >
          Search by car name:
        </label>
        <input
          id="search"
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="e.g. chevrolet impala"
          className="w-full md:w-1/2 border border-gray-300 dark:border-gray-600 rounded p-2 text-sm text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800"
        />
      </div>

      {/* Filters */}
      <div className="mt-6 space-y-2">

        {Object.entries(filters).map(([category, options]) => {
          const isOpen = openCategories[category] ?? false;
          return (
            <div key={category} className="border border-gray-300 dark:border-gray-700 rounded">
              {/* Header with toggle */}
              <button
                type="button"
                onClick={() => toggleCategory(category)}
                className="flex justify-between items-center w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-t cursor-pointer"
                aria-expanded={isOpen}
                aria-controls={`${category}-options`}
              >
                <span className="capitalize">{category}</span>
                <svg
                  className={`w-5 h-5 transform transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Options (checkboxes) */}
              {isOpen && (
                <div
                  id={`${category}-options`}
                  className="px-4 py-2 max-h-60 overflow-auto bg-white dark:bg-gray-900"
                >
                  {options.map(option => (
                    <label
                      key={option}
                      className="flex items-center space-x-2 mb-2 cursor-pointer text-gray-700 dark:text-gray-300"
                    >
                      <input
                        type="checkbox"
                        checked={selectedFilters[category]?.has(option) ?? false}
                        onChange={() => handleCheckboxChange(category, option)}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                      />
                      <span className="capitalize">{option}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Reset Button */}
      <div >
        <button
          onClick={resetAll}
          className="mt-6 px-4 py-2 mx-auto bg-gray-700 text-white rounded hover:bg-gray-600"
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default Filters;
