// Book Details Page — shows full information about a single book
import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

// Helper to render star rating
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

function BookDetails() {
  // Get book ID from dynamic route param
  const { id } = useParams();
  const navigate = useNavigate();

  // Look up the specific book from Redux store by ID
  const book = useSelector((state) =>
    state.books.list.find((b) => b.id === parseInt(id))
  );

  // If no book found with this ID, show a friendly error
  if (!book) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-state">
            <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🔍</div>
            <h3>Book Not Found</h3>
            <p>We couldn't find a book with this ID.</p>
            <Link to="/books" className="btn btn-primary" style={{ marginTop: "24px", display: "inline-flex" }}>
              Back to Browse
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="container">

        {/* ========= BACK BUTTON ========= */}
        <button
          onClick={() => navigate(-1)}
          className="btn btn-ghost"
          style={{ marginBottom: "32px", paddingLeft: 0 }}
        >
          ← Back to Browse
        </button>

        {/* ========= BOOK DETAIL LAYOUT ========= */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "280px 1fr",
            gap: "48px",
            alignItems: "start",
          }}
        >
          {/* Left: Book cover */}
          <div>
            {book.cover ? (
              <img
                src={book.cover}
                alt={`Cover of ${book.title}`}
                style={{
                  width: "100%",
                  borderRadius: "var(--radius-lg)",
                  boxShadow: "var(--shadow-lg)",
                }}
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
            ) : null}
            {/* Fallback cover */}
            <div
              style={{
                display: book.cover ? "none" : "flex",
                width: "100%",
                height: "380px",
                background: "linear-gradient(135deg, var(--bg-elevated), var(--bg-secondary))",
                borderRadius: "var(--radius-lg)",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "5rem",
              }}
            >
              📖
            </div>

            {/* Meta info below cover */}
            <div
              style={{
                marginTop: "20px",
                padding: "20px",
                background: "var(--bg-card)",
                borderRadius: "var(--radius-lg)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              {book.year && (
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>Published</span>
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>{book.year}</span>
                </div>
              )}
              {book.pages && (
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>Pages</span>
                  <span style={{ color: "var(--text-secondary)", fontSize: "0.8rem" }}>{book.pages}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Book details */}
          <div className="animate-in">
            {/* Category */}
            <span className="book-card-category" style={{ fontSize: "0.75rem" }}>
              {book.category}
            </span>

            {/* Title */}
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "2.8rem",
                fontWeight: "900",
                color: "var(--text-primary)",
                lineHeight: "1.1",
                margin: "12px 0 8px",
              }}
            >
              {book.title}
            </h1>

            {/* Author */}
            <p
              style={{
                fontSize: "1.1rem",
                color: "var(--text-secondary)",
                marginBottom: "20px",
              }}
            >
              by <strong style={{ color: "var(--accent)" }}>{book.author}</strong>
            </p>

            {/* Star rating */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "32px",
                padding: "16px 20px",
                background: "var(--bg-card)",
                borderRadius: "var(--radius)",
                border: "1px solid var(--border-subtle)",
                display: "inline-flex",
              }}
            >
              <span style={{ color: "var(--accent)", fontSize: "1.2rem", letterSpacing: "2px" }}>
                {renderStars(book.rating)}
              </span>
              <span style={{ color: "var(--text-primary)", fontWeight: "600" }}>{book.rating}</span>
              <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>/ 5.0</span>
            </div>

            <div className="divider" style={{ margin: "24px 0" }} />

            {/* Description */}
            <div>
              <p className="section-label" style={{ marginBottom: "12px" }}>About this book</p>
              <p
                style={{
                  color: "var(--text-secondary)",
                  lineHeight: "1.8",
                  fontSize: "0.95rem",
                }}
              >
                {book.description}
              </p>
            </div>

            {/* Action buttons */}
            <div style={{ display: "flex", gap: "12px", marginTop: "36px" }}>
              <Link to="/books" className="btn btn-primary">
                Browse More Books
              </Link>
              <Link to={`/books/${book.category}`} className="btn btn-outline">
                More {book.category}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;
