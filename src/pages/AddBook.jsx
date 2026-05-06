// Add Book Page — form to add a new book, uses Redux to manage state
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addBook } from "../store/booksSlice";
import { CATEGORIES } from "../data/books";

// Initial empty form state
const EMPTY_FORM = {
  title: "",
  author: "",
  category: "",
  description: "",
  rating: "",
  year: "",
  pages: "",
  cover: "",
};

function AddBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Form data state
  const [formData, setFormData] = useState(EMPTY_FORM);

  // Validation errors state
  const [errors, setErrors] = useState({});

  // Loading state for submit button feedback
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes and clear the error for that field
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validate all required fields
  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Book title is required.";
    }

    if (!formData.author.trim()) {
      newErrors.author = "Author name is required.";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required.";
    } else if (formData.description.trim().length < 20) {
      newErrors.description = "Description must be at least 20 characters.";
    }

    if (!formData.rating) {
      newErrors.rating = "Rating is required.";
    } else {
      const r = parseFloat(formData.rating);
      if (isNaN(r) || r < 0 || r > 5) {
        newErrors.rating = "Rating must be a number between 0 and 5.";
      }
    }

    if (formData.year && (isNaN(formData.year) || formData.year < 1000 || formData.year > new Date().getFullYear())) {
      newErrors.year = `Year must be between 1000 and ${new Date().getFullYear()}.`;
    }

    if (formData.pages && (isNaN(formData.pages) || formData.pages < 1)) {
      newErrors.pages = "Pages must be a positive number.";
    }

    return newErrors;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      // Show validation errors
      setErrors(validationErrors);
      return;
    }

    // Simulate brief loading
    setIsSubmitting(true);

    // Dispatch the addBook action to Redux store
    dispatch(
      addBook({
        ...formData,
        year: formData.year ? parseInt(formData.year) : null,
        pages: formData.pages ? parseInt(formData.pages) : null,
      })
    );

    // Redirect to Browse Books page after successful submission
    // The newly added book will appear at the beginning of the list
    setTimeout(() => {
      navigate("/books");
    }, 300);
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>

          {/* ========= PAGE HEADER ========= */}
          <div style={{ marginBottom: "40px" }}>
            <p className="section-label">Library</p>
            <h1 className="section-title">Add a New Book</h1>
            <p className="section-sub">
              Fill in the details below to add a new book to the library collection.
            </p>
          </div>

          {/* ========= ADD BOOK FORM ========= */}
          <form
            onSubmit={handleSubmit}
            noValidate
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-lg)",
              padding: "36px",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            {/* Title */}
            <div className="form-group">
              <label className="form-label" htmlFor="title">
                Book Title <span style={{ color: "var(--accent)" }}>*</span>
              </label>
              <input
                id="title"
                name="title"
                type="text"
                className={`form-input ${errors.title ? "error" : ""}`}
                placeholder="e.g. The Midnight Library"
                value={formData.title}
                onChange={handleChange}
              />
              {errors.title && <span className="form-error">{errors.title}</span>}
            </div>

            {/* Author */}
            <div className="form-group">
              <label className="form-label" htmlFor="author">
                Author <span style={{ color: "var(--accent)" }}>*</span>
              </label>
              <input
                id="author"
                name="author"
                type="text"
                className={`form-input ${errors.author ? "error" : ""}`}
                placeholder="e.g. Matt Haig"
                value={formData.author}
                onChange={handleChange}
              />
              {errors.author && <span className="form-error">{errors.author}</span>}
            </div>

            {/* Category */}
            <div className="form-group">
              <label className="form-label" htmlFor="category">
                Category <span style={{ color: "var(--accent)" }}>*</span>
              </label>
              <select
                id="category"
                name="category"
                className={`form-input ${errors.category ? "error" : ""}`}
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Select a category...</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && <span className="form-error">{errors.category}</span>}
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label" htmlFor="description">
                Description <span style={{ color: "var(--accent)" }}>*</span>
              </label>
              <textarea
                id="description"
                name="description"
                className={`form-input ${errors.description ? "error" : ""}`}
                placeholder="Write a brief summary of the book..."
                value={formData.description}
                onChange={handleChange}
                rows={4}
              />
              {errors.description && <span className="form-error">{errors.description}</span>}
            </div>

            {/* Rating */}
            <div className="form-group">
              <label className="form-label" htmlFor="rating">
                Rating (0–5) <span style={{ color: "var(--accent)" }}>*</span>
              </label>
              <input
                id="rating"
                name="rating"
                type="number"
                step="0.1"
                min="0"
                max="5"
                className={`form-input ${errors.rating ? "error" : ""}`}
                placeholder="e.g. 4.5"
                value={formData.rating}
                onChange={handleChange}
              />
              {errors.rating && <span className="form-error">{errors.rating}</span>}
            </div>

            {/* Optional fields: Year and Pages in a row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div className="form-group">
                <label className="form-label" htmlFor="year">
                  Publication Year
                </label>
                <input
                  id="year"
                  name="year"
                  type="number"
                  className={`form-input ${errors.year ? "error" : ""}`}
                  placeholder="e.g. 2020"
                  value={formData.year}
                  onChange={handleChange}
                />
                {errors.year && <span className="form-error">{errors.year}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="pages">
                  Number of Pages
                </label>
                <input
                  id="pages"
                  name="pages"
                  type="number"
                  className={`form-input ${errors.pages ? "error" : ""}`}
                  placeholder="e.g. 304"
                  value={formData.pages}
                  onChange={handleChange}
                />
                {errors.pages && <span className="form-error">{errors.pages}</span>}
              </div>
            </div>

            {/* Cover URL (optional) */}
            <div className="form-group">
              <label className="form-label" htmlFor="cover">
                Cover Image URL <span style={{ color: "var(--text-muted)", fontWeight: "400" }}>(optional)</span>
              </label>
              <input
                id="cover"
                name="cover"
                type="url"
                className="form-input"
                placeholder="https://example.com/book-cover.jpg"
                value={formData.cover}
                onChange={handleChange}
              />
            </div>

            {/* Submit button */}
            <div style={{ display: "flex", gap: "12px", paddingTop: "8px" }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
                style={{ flex: 1, justifyContent: "center", padding: "14px" }}
              >
                {isSubmitting ? "Adding book..." : "Add to Library"}
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setFormData(EMPTY_FORM);
                  setErrors({});
                }}
              >
                Reset
              </button>
            </div>

            {/* Required fields note */}
            <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", textAlign: "center" }}>
              Fields marked with <span style={{ color: "var(--accent)" }}>*</span> are required.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddBook;
