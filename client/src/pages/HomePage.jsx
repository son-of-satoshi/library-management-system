import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import BookGrid from '../components/BookGrid';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    axios
      .get(`${baseUrl}/genres`)
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
        setGenres(list);
      })
      .catch((err) => {
        console.error('Failed to load genres:', err);
      });
  }, []);

  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Library Catalog
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Browse available books, filter by genre, or search by title and author.
          </p>
        </header>

        <section className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar onSearch={handleSearch} />

          <select
            aria-label="Filter by genre"
            value={genreId}
            onChange={(e) => setGenreId(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
          >
            <option value="">All Genres</option>
            {genres.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort books"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
          >
            <option value="">Default Order</option>
            <option value="title">Title (A–Z)</option>
            <option value="author">Author (A–Z)</option>
          </select>
        </section>

        <BookGrid genreId={genreId} search={search} sortBy={sortBy} />
      </div>
    </main>
  );
}