/**
 * store.js — Redux store configuration
 * 
 * Configures the Redux store using Redux Toolkit's configureStore.
 * 
 * Store structure:
 * {
 *   books: {
 *     list: Array<Book> - Array of all books in the library
 *   }
 * }
 * 
 * Reducers:
 * - booksReducer: Manages the books state (defined in booksSlice.js)
 * 
 * The store is used throughout the app via useSelector and useDispatch hooks
 * to access and modify the global book list.
 */
import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "./booksSlice";

// Configure the Redux store with the books reducer
// This single source of truth holds all application state
const store = configureStore({
  reducer: {
    books: booksReducer,
  },
});

export default store;
