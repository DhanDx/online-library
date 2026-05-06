// Home Page — landing page with welcome message, categories, and popular books
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { CATEGORIES } from "../data/books";
import BookCard from "../components/BookCard";

function Home() {
  // Get books from Redux store
  const books = useSelector((state) => state.books.list);

  // Select popular books (top 4 by rating)
  const popularBooks = [...books]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <div className="page-wrapper">
      <div className="container">

        {/* ========= HERO SECTION ========= */}
        <section style={{ textAlign: "center", padding: "60px 0 80px" }}>
          <p className="section-label" style={{ justifyContent: "center", display: "block" }}>
            Your Personal Library
          </p>
          <h1
            className="section-title"
            style={{
              fontSize: "3.5rem",
              maxWidth: "700px",
              margin: "12px auto 20px",
              background: "linear-gradient(135deg, #f0ebe3, #d4a853)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Discover Your Next Great Read
          </h1>
          <p
            className="section-sub"
            style={{ margin: "0 auto 36px", textAlign: "center", fontSize: "1rem" }}
          >
            Explore thousands of books across every genre. Browse, discover, and
            build your perfect reading list.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/books" className="btn btn-primary" style={{ padding: "14px 32px", fontSize: "0.95rem" }}>
              Browse Library
            </Link>
            <Link to="/add-book" className="btn btn-outline" style={{ padding: "14px 32px", fontSize: "0.95rem" }}>
              Add a Book
            </Link>
          </div>
        </section>

        <div className="divider" />

        {/* ========= CATEGORIES SECTION ========= */}
        <section style={{ marginBottom: "64px" }}>
          <p className="section-label">Explore by Genre</p>
          <h2 className="section-title" style={{ fontSize: "1.6rem", marginBottom: "24px" }}>
            Book Categories
          </h2>

          {/* Category cards grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: "16px",
            }}
            className="stagger"
          >
            {CATEGORIES.map((cat) => {
              // Assign a unique emoji per category
              const icons = {
                Fiction: "✍️",
                "Non-Fiction": "📰",
                "Sci-Fi": "🚀",
                Mystery: "🔍",
                Biography: "👤",
                Fantasy: "🧙",
              };
              return (
                <Link
                  key={cat}
                  to={`/books/${cat}`}
                  className="animate-in"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    padding: "28px 16px",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "var(--radius-lg)",
                    textAlign: "center",
                    transition: "var(--transition)",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.background = "var(--accent-dim)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border-subtle)";
                    e.currentTarget.style.background = "var(--bg-card)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <span style={{ fontSize: "2rem" }}>{icons[cat] || "📚"}</span>
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.9rem",
                      fontWeight: "700",
                      color: "var(--text-primary)",
                    }}
                  >
                    {cat}
                  </span>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    {books.filter((b) => b.category === cat).length} books
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="divider" />

        {/* ========= POPULAR BOOKS SECTION ========= */}
        <section>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "28px",
            }}
          >
            <div>
              <p className="section-label">Top Rated</p>
              <h2 className="section-title" style={{ fontSize: "1.6rem", marginBottom: 0 }}>
                Popular Books
              </h2>
            </div>
            <Link
              to="/books"
              className="btn btn-ghost"
              style={{ fontSize: "0.85rem", color: "var(--accent)" }}
            >
              View All →
            </Link>
          </div>

          {/* Popular books grid — displays as cards */}
          <div className="books-grid stagger">
            {popularBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
