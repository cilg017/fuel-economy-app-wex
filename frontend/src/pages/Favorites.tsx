import { useFavoritesContext } from '../context/FavoritesContext';
import { useCarContext } from '../context/CarContext';
import { useNavigate } from 'react-router-dom';

const Favorites = () => {
  const { favorites } = useFavoritesContext();
  const { cars } = useCarContext();
  const navigate = useNavigate();

  const favoriteCars = cars.filter(car => favorites.includes(car['car name']));

  return (
    <div className="max-w-4xl mx-auto p-4 pt-20">
      <h1 className="text-3xl font-bold mb-4">My Favorite Cars</h1>
      {favoriteCars.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        <ul className="space-y-2">
          {favoriteCars.map((car, i) => (
            <li
              key={i}
              className="cursor-pointer hover:underline"
              onClick={() => navigate(`/vehicles/${encodeURIComponent(car['car name'])}`)}
            >
              {car['car name']}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Favorites;