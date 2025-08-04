import React from 'react';

const About = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 pt-24 text-gray-800 dark:text-gray-200">
      <h1 className="text-4xl font-bold mb-4">About This Project</h1>
      
      <p className="mb-4">
        This application provides an interactive interface to explore, compare, and analyze data on classic vehicles. Built with React and powered by a structured dataset of cars from the late 20th century, the app allows users to filter vehicles, view detailed specifications, compare features side-by-side, and visualize key trends across the dataset.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Features</h2>
      <ul className="list-disc list-inside mb-4">
        <li>Browse and search vehicles with key specs</li>
        <li>Visualize fuel efficiency trends and performance by cylinder count</li>
        <li>Compare two cars side-by-side across multiple dimensions</li>
        <li>Filter results by attributes like MPG, cylinders, and model year</li>
        <li>Manage your favorite cars</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Tech Stack</h2>
      <ul className="list-disc list-inside mb-4">
        <li><strong>React</strong> with <strong>Vite</strong> for the frontend</li>
        <li><strong>React Router</strong> for client-side routing</li>
        <li><strong>Tailwind CSS</strong> for utility-first styling</li>
        <li><strong>Context API</strong> for state management</li>
        <li><strong>Recharts</strong> for trends & data visualization</li>
        <li><strong>Expresss</strong> for the backend</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Future Improvements</h2>
      <ul className="list-disc list-inside mb-4">
        <li>Improve mobile responsiveness and accessibility</li>
        <li>Enable users to share car comparison results</li>
        <li>Data fetching optimization - fetch static data at build time for faster page loads</li>
      </ul>
    </div>
  );
};

export default About;
