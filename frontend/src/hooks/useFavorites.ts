import { useState, useEffect } from 'react';

const FAVORITES_KEY = 'favorites';

export const useFavorites = () => {
    // Store favorites as an array of strings - car name
    const [favorites, setFavorites] = useState<string[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem(FAVORITES_KEY);
        if (stored) {
            setFavorites(JSON.parse(stored));
        }
    }, []);

    useEffect(() => {
        // Update localStorage whenever favorites change
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }, [favorites]);

    const addFavorite = (carName: string) => {
        if (!favorites.includes(carName)) {
            setFavorites([...favorites, carName]);
        }
    };

    const removeFavorite = (carName: string) => {
        setFavorites(favorites.filter(name => name !== carName));
    };

    const isFavorite = (carName: string) => favorites.includes(carName);

    return { favorites, addFavorite, removeFavorite, isFavorite };
};
