/**
 * NotFound.jsx — 404 Not Found page
 * 
 * Displays when user navigates to a non-existent route.
 * 
 * Features:
 * - Per specification: NO navbar component displayed
 * - Shows the invalid URL that was accessed
 * - Large 404 error display with gradient text
 * - User-friendly error message
 * - Link back to home page
 * - Centered layout with full viewport height
 */
import { useLocation, Link } from "react-router-dom";

function NotFound() {
  // Get the current invalid URL path from location object
  const location = useLocation();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        textAlign: "center",
        background: "var(--bg-primary)",
      }}
    >
      {/* Large 404 display with gradient styling */}
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "10rem",
          fontWeight: "900",
          lineHeight: "1",
          background: "linear-gradient(135deg, var(--bg-elevated), var(--bg-card))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "8px",
          userSelect: "none",
        }}
      >
        404
      </div>

      {/* Error title */}
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.8rem",
          color: "var(--text-primary)",
          marginBottom: "12px",
        }}
      >
        Page Not Found
      </h1>

      {/* Error message with attempted URL */}
      <p style={{ color: "var(--text-secondary)", marginBottom: "8px", maxWidth: "400px" }}>
        The page at <code style={{ background: "var(--bg-card)", padding: "4px 8px", borderRadius: "4px" }}>{location.pathname}</code> doesn't exist.
      </p>
      <p style={{ color: "var(--text-muted)", marginBottom: "36px", maxWidth: "400px" }}>
        This page might have been moved or deleted.
      </p>

      {/* Link back to home page */}
      <Link to="/" className="btn btn-primary">
        Go Back Home
      </Link>
    </div>
  );
}

export default NotFound;
        The page you're looking for doesn't exist or may have been moved.
      </p>

      {/* Display the invalid route URL as required */}
      <div
        style={{
          display: "inline-block",
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "10px 20px",
          marginTop: "16px",
          marginBottom: "36px",
          fontFamily: "monospace",
          fontSize: "0.85rem",
          color: "var(--accent)",
        }}
      >
        {location.pathname}
      </div>

      {/* Link back to Home page */}
      <Link to="/" className="btn btn-primary" style={{ padding: "14px 32px" }}>
        ← Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
