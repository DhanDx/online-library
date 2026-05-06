/**
 * App.jsx — Root component with React Router routing configuration
 * 
 * This is the main application component that:
 * - Wraps the entire app with Redux Provider for global state management
 * - Sets up React Router with all application routes
 * - Provides the Layout component (Navbar + main content) for all pages except 404
 * - Handles client-side routing and navigation
 */
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store/store";
import Home from "./pages/Home";
import BrowseBooks from "./pages/BrowseBooks";
import BookDetails from "./pages/BookDetails";
import AddBook from "./pages/AddBook";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import "./styles/global.css";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/books" element={<Layout><BrowseBooks /></Layout>} />
          <Route path="/books/details/:id" element={<Layout><BookDetails /></Layout>} />
          <Route path="/books/:category" element={<Layout><BrowseBooks /></Layout>} />
          <Route path="/add-book" element={<Layout><AddBook /></Layout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;
