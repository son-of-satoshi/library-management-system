import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

export default function Navbar() {
  const { readingList } = useReadingList();

  return (
    <header>
      <nav aria-label="Primary navigation">
        <Link to="/">Library</Link>
        <Link to="/reading-list">Reading List ({readingList.length})</Link>
        <Link to="/book-space">Book Space</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>
    </header>
  );
}