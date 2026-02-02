import { useMemo } from 'react';
import { books } from '../data/books';

export const useBooks = ({ query, category, sort } = {}) => {
  return useMemo(() => {
    let filtered = [...books];

    if (query) {
      const search = query.toLowerCase();
      filtered = filtered.filter(
        (book) =>
          book.title.toLowerCase().includes(search) ||
          book.author.toLowerCase().includes(search)
      );
    }

    if (category && category !== 'Все') {
      filtered = filtered.filter((book) => book.category === category);
    }

    if (sort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    if (sort === 'year') {
      filtered.sort((a, b) => b.year - a.year);
    }

    return filtered;
  }, [query, category, sort]);
};
