import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  const genreName = book.genre?.name || book.genreName || null;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          {genreName && (
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
              {genreName}
            </span>
          )}
          {typeof book.availableCopies === 'number' && (
            <span className="text-xs text-slate-500">
              {book.availableCopies > 0
                ? `${book.availableCopies} available`
                : 'Checked out'}
            </span>
          )}
        </div>

        <h2 className="text-lg font-semibold text-slate-900 line-clamp-2">
          {book.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600">by {book.author}</p>

        {book.description && (
          <p className="mt-3 text-sm text-slate-500 line-clamp-3">
            {book.description}
          </p>
        )}
      </div>

      <div className="mt-5 pt-3 border-t border-slate-100">
        <Link
          to={`/books/${book.id}`}
          className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          View details →
        </Link>
      </div>
    </article>
  );
}