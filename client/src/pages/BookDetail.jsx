import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function fetchBook() {
      setLoading(true);
      setError('');
      try {
        const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
        const res = await axios.get(`${baseUrl}/books/${id}`);
        if (!active) return;
        setBook(res.data);
      } catch (err) {
        if (!active) return;
        console.error('Failed to fetch book detail:', err);
        setError('Book not found or could not be loaded.');
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchBook();
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="mb-6 inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          ← Back to Catalog
        </Link>

        {loading && (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-slate-600">
            Loading book details...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && book && (
          <article className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
            {book.genre?.name && (
              <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                {book.genre.name}
              </span>
            )}

            <h1 className="mt-3 text-3xl font-bold text-slate-900">
              {book.title}
            </h1>
            <p className="mt-1 text-base text-slate-600">by {book.author}</p>

            <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-slate-100 py-4 sm:grid-cols-2 text-sm">
              {book.isbn && (
                <div>
                  <dt className="font-medium text-slate-500">ISBN</dt>
                  <dd className="mt-0.5 text-slate-900">{book.isbn}</dd>
                </div>
              )}
              {typeof book.availableCopies === 'number' && (
                <div>
                  <dt className="font-medium text-slate-500">Availability</dt>
                  <dd className="mt-0.5 text-slate-900">
                    {book.availableCopies} copies available
                  </dd>
                </div>
              )}
              {book.publishedYear && (
                <div>
                  <dt className="font-medium text-slate-500">Published Year</dt>
                  <dd className="mt-0.5 text-slate-900">{book.publishedYear}</dd>
                </div>
              )}
            </dl>

            <div className="mt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Overview
              </h2>
              <p className="mt-2 leading-relaxed text-slate-700">
                {book.description || 'No description available for this book.'}
              </p>
            </div>
          </article>
        )}
      </div>
    </main>
  );
}