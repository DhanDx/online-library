/**
 * Navbar.jsx — Navigation bar component
 * 
 * Displays the application navigation header on all pages except the 404 page.
 * 
 * Features:
 * - Brand logo/title that links to home page
 * - Navigation links with active state highlighting
 * - Links to: Home, Browse Books, Add Book pages
 * - Responsive design with flexbox layout
 * - Uses React Router NavLink for active route styling
 */
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        {/* Brand logo/title — links back to home page */}
        <NavLink to="/" className="navbar-brand">
          <span>📚</span> Librarium
        </NavLink>

        {/* Navigation links — styled with active state indicator */}
        <ul className="navbar-links">
          {/* Home link */}
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Home
            </NavLink>
          </li>
          
          {/* Browse Books link — shows all books or filtered books */}
          <li>
            <NavLink
              to="/books"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Browse Books
            </NavLink>
          </li>
          
          {/* Add Book link — form to add new book to library */}
          <li>
            <NavLink
              to="/add-book"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Add Book
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
