// Browse Books Page — shows all books with category filtering and search
import { useState, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { CATEGORIES } from "../data/books";
import BookCard from "../components/BookCard";

function BrowseBooks() {
  // Get category from URL params (dynamic routing: /books/:category)
  const { category } = useParams();
  const navigate = useNavigate();

  // Get all books from Redux store
  const books = useSelector((state) => state.books.list);

  // Local state for search query
  const [searchQuery, setSearchQuery] = useState("");

  // Determine the active category (from URL or "All")
  const activeCategory = category || "All";

  // Filter books by category and search query
  const filteredBooks = useMemo(() => {
    let result = books;

    // Filter by category if not "All"
    if (activeCategory !== "All") {
      result = result.filter((book) => book.category === activeCategory);
    }

    // Filter by search query (title or author)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (book) =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query)
      );
    }

    return result;
  }, [books, activeCategory, searchQuery]);

  // Handle category chip click — navigate to filtered route
  const handleCategoryClick = (cat) => {
    setSearchQuery(""); // Reset search when changing category
    if (cat === "All") {
      navigate("/books");
    } else {
      navigate(`/books/${cat}`);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container">

        {/* ========= PAGE HEADER ========= */}
        <div style={{ marginBottom: "40px" }}>
          <p className="section-label">Collection</p>
          <h1 className="section-title">
            {activeCategory === "All" ? "All Books" : activeCategory}
          </h1>
          <p className="section-sub">
            {filteredBooks.length} book{filteredBooks.length !== 1 ? "s" : ""} found
            {searchQuery && ` for "${searchQuery}"`}
          </p>
        </div>

        {/* ========= SEARCH BAR ========= */}
        <div style={{ marginBottom: "28px" }}>
          <div className="search-bar" style={{ maxWidth: "480px" }}>
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by title or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search books"
            />
            {/* Clear button */}
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--text-muted)",
                  cursor: "pointer",
                  fontSize: "1rem",
                  padding: "0",
                }}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* ========= CATEGORY FILTER CHIPS ========= */}
        <div className="category-chips" style={{ marginBottom: "40px" }}>
          {/* "All" chip */}
          <button
            className={`chip ${activeCategory === "All" ? "active" : ""}`}
            onClick={() => handleCategoryClick("All")}
          >
            All
          </button>
          {/* Per-category chips */}
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`chip ${activeCategory === cat ? "active" : ""}`}
              onClick={() => handleCategoryClick(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ========= BOOKS GRID ========= */}
        {filteredBooks.length > 0 ? (
          <div className="books-grid stagger">
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          // Empty state when no books match
          <div className="empty-state">
            <div style={{ fontSize: "3rem", marginBottom: "16px" }}>📭</div>
            <h3>No books found</h3>
            <p>Try adjusting your search or selecting a different category.</p>
            <Link
              to="/books"
              className="btn btn-outline"
              style={{ marginTop: "24px", display: "inline-flex" }}
              onClick={() => setSearchQuery("")}
            >
              Clear filters
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default BrowseBooks;
