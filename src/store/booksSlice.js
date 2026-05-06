/**
 * booksSlice.js — Redux slice for managing books state
 * 
 * Redux Toolkit slice that handles all book-related state management.
 * Uses Immer under the hood for immutable state updates.
 * 
 * State Structure:
 * {
 *   list: [
 *     {
 *       id: number (generated from timestamp when added),
 *       title: string,
 *       author: string,
 *       category: string,
 *       description: string,
 *       rating: number (0-5),
 *       cover: string (URL),
 *       year: number,
 *       pages: number
 *     },
 *     ...
 *   ]
 * }
 * 
 * Actions:
 * - addBook(bookData): Adds a new book to the beginning of the list
 *   - Generates unique ID from current timestamp
 *   - Parses rating as float
 *   - Prepends to list so new books appear first
 */
import { createSlice } from "@reduxjs/toolkit";
import { initialBooks } from "../data/books";

const booksSlice = createSlice({
  name: "books",
  initialState: {
    // Initialize with dummy book data imported from data/books.js
    list: initialBooks,
  },
  reducers: {
    /**
     * addBook action — Adds a new book to the library
     * 
     * Payload should contain:
     * - title (required): Book title
     * - author (required): Author name
     * - category (required): One of the predefined categories
     * - description (required): Book description (min 20 chars)
     * - rating (required): Rating between 0-5
     * - year (optional): Publication year
     * - pages (optional): Number of pages
     * - cover (optional): Cover image URL
     * 
     * The reducer:
     * 1. Generates a unique ID using Date.now() timestamp
     * 2. Parses rating as a float (with 0 as default if invalid)
     * 3. Adds the complete book object to the beginning of the list
     */
    addBook: (state, action) => {
      const newBook = {
        ...action.payload,
        // Generate a unique ID based on current timestamp (milliseconds since epoch)
        // Note: In a real app with a backend, the ID would come from the database
        id: Date.now(),
        // Ensure rating is a valid number, default to 0 if parsing fails
        rating: parseFloat(action.payload.rating) || 0,
      };
      // Add new book at the beginning of the list using unshift
      // This ensures newly added books appear first in browse pages
      state.list.unshift(newBook);
    },
  },
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;
