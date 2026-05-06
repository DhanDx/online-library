/**
 * BookCard.jsx — Reusable book card component
 * 
 * Displays a book in card format with:
 * - Book cover image (with fallback emoji if image unavailable)
 * - Category badge
 * - Title and author information
 * - Star rating visualization
 * - Link to detailed book view
 * 
 * Used in:
 * - Home page (popular books section)
 * - Browse Books page (books grid)
 * 
 * @param {Object} book - Book object with all book properties
 * @param {number} book.id - Unique book identifier
 * @param {string} book.title - Book title
 * @param {string} book.author - Author name
 * @param {string} book.category - Book category
 * @param {number} book.rating - Rating (0-5)
 * @param {string} book.cover - Cover image URL (optional)
 */
import { Link } from "react-router-dom";

/**
 * renderStars — Helper function to visualize rating as stars
 * 
 * Converts a decimal rating (e.g., 4.5) into a visual star representation.
 * Uses: ★ (full star), ½ (half star), ☆ (empty star)
 * 
 * Examples:
 * - 4.5 rating → ★★★★½☆ (4 full + 1 half + 1 empty)
 * - 4.0 rating → ★★★★☆☆ (4 full + 2 empty)
 * - 4.3 rating → ★★★★☆☆ (4 full + 1 half + 1 empty)
 * 
 * @param {number} rating - Rating value (0-5)
 * @returns {string} Star visualization string
 */
function renderStars(rating) {
  // Calculate number of full stars (rounded down)
  const full = Math.floor(rating);
  // Check if there's a half star (remainder >= 0.5)
  const half = rating % 1 >= 0.5;
  // Calculate remaining empty stars to fill 5-star display
  const empty = 5 - full - (half ? 1 : 0);
  // Concatenate and return star representation
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

function BookCard({ book }) {
  return (
    <div className="book-card animate-in">
      {/* Book cover image section */}
      {book.cover ? (
        <img
          src={book.cover}
          alt={`Cover of ${book.title}`}
          className="book-card-cover"
          onError={(e) => {
            // If image fails to load, hide it and show fallback
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }}
        />
      ) : null}
      
      {/* Fallback emoji when cover image is missing or fails to load */}
      <div
        className="book-card-cover-fallback"
        style={{ display: book.cover ? "none" : "flex" }}
      >
        📖
      </div>

      {/* Card body with book information */}
      <div className="book-card-body">
        {/* Category badge */}
        <span className="book-card-category">{book.category}</span>

        {/* Title and author */}
        <h3 className="book-card-title">{book.title}</h3>
        <p className="book-card-author">by {book.author}</p>

        {/* Star rating and numeric score */}
        <div className="book-card-rating">
          <span className="stars">{renderStars(book.rating)}</span>
          <span className="rating-num">{book.rating}</span>
        </div>
      </div>

      {/* Footer with link to detailed book view */}
      <div className="book-card-footer">
        <Link to={`/books/details/${book.id}`}>View Details →</Link>
      </div>
    </div>
  );
}

export default BookCard;
