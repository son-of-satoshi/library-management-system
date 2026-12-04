import { useEffect, useState } from 'react';
import axios from 'axios';
import BookCard from './BookCard';

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-3 h-4 w-20 rounded-full bg-slate-200" />
      <div className="h-5 w-3/4 rounded bg-slate-200" />
      <div className="mt-2 h-4 w-1/2 rounded bg-slate-200" />
      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-slate-200" />
        <div className="h-3 w-5/6 rounded bg-slate-200" />
      </div>
    </div>
  );
}

export default function BookGrid({ genreId, search, sortBy = '' }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function fetchBooks() {
      setLoading(true);
      setError('');

      try {
        const params = {};
        if (genreId) params.genreId = genreId;
        if (search) params.search = search;
        if (sortBy) params.sortBy = sortBy;

        const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
        const res = await axios.get(`${baseUrl}/books`, { params });

        if (!active) return;
        const list = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
        setBooks(list);
      } catch (err) {
        if (!active) return;
        console.error('Failed to fetch books:', err);
        setError('Could not load books from the catalog. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchBooks();
    return () => {
      active = false;
    };
  }, [genreId, search, sortBy]);

  if (loading) {
    return (
      <div
        aria-busy="true"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <SkeletonCard key={idx} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
        <p className="font-medium">{error}</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-base font-medium text-slate-700">No books found</p>
        <p className="mt-1 text-sm text-slate-500">
          Try adjusting your search query or clearing the genre filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}