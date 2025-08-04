import { NavLink } from 'react-router-dom';

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `px-4 py-2 rounded hover:bg-gray-200 ${
    isActive ? 'font-bold text-blue-600 underline' : 'text-gray-700'
  }`;

const NavBar = () => {
  return (
    <nav className="bg-white shadow-md p-4 flex space-x-4 fixed top-0 left-0 right-0 z-50">

      <NavLink to="/dashboard" className={linkClasses}>
        Dashboard
      </NavLink>
      <NavLink to="/compare" className={linkClasses}>
        Compare
      </NavLink>
      <NavLink to="/trends" className={linkClasses}>
        Trends
      </NavLink>
      <NavLink to="/favorites" className={linkClasses}>
        Favorites
      </NavLink>
      <NavLink to="/about" className={linkClasses}>
        About
      </NavLink>
      
    </nav>
  );
};

export default NavBar;
