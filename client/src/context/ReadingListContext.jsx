import { createContext, useContext, useEffect, useReducer } from "react";

const ReadingListContext = createContext(null);
const STORAGE_KEY = "reading_list";

function loadInitialReadingList() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK": {
      const book = action.payload;
      if (!book || book.id === undefined || book.id === null) {
        return state;
      }
      const exists = state.some((item) => item.id === book.id);
      if (exists) {
        return state;
      }
      return [...state, book];
    }
    case "REMOVE_BOOK":
      return state.filter((book) => book.id !== action.payload);
    case "CLEAR_LIST":
      return [];
    case "MERGE_LIST": {
      const incoming = Array.isArray(action.payload) ? action.payload : [];
      const seenIds = new Set(state.map((book) => book.id));
      const merged = [...state];

      for (const book of incoming) {
        if (
          book &&
          book.id !== undefined &&
          book.id !== null &&
          !seenIds.has(book.id)
        ) {
          seenIds.add(book.id);
          merged.push(book);
        }
      }

      return merged;
    }
    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    loadInitialReadingList
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList));
    } catch {
      // Ignore storage or privacy mode errors
    }
  }, [readingList]);

  const addBook = (book) => dispatch({ type: "ADD_BOOK", payload: book });
  const removeBook = (bookId) =>
    dispatch({ type: "REMOVE_BOOK", payload: bookId });
  const clearList = () => dispatch({ type: "CLEAR_LIST" });
  const mergeReadingList = (books) =>
    dispatch({ type: "MERGE_LIST", payload: books });

  return (
    <ReadingListContext.Provider
      value={{
        readingList,
        dispatch,
        addBook,
        removeBook,
        clearList,
        mergeReadingList,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const context = useContext(ReadingListContext);
  if (!context) {
    throw new Error("useReadingList must be used within a ReadingListProvider");
  }
  return context;
}