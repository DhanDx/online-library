# 📚 Librarium — Online Library System

A full-featured online library application built with **React 19**, **Vite**, **React Router v7**, and **Redux Toolkit**. Librarium provides an intuitive interface for discovering, browsing, and managing a digital book collection with advanced filtering and search capabilities.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [Build for Production](#build-for-production)
- [Project Structure](#project-structure)
- [Available Routes](#available-routes)
- [Core Features Explained](#core-features-explained)
- [State Management](#state-management)
- [Development](#development)
- [Troubleshooting](#troubleshooting)

## ✨ Features

### 🏠 Home Page
- Welcome hero section with call-to-action buttons
- Browse categories grid showing all book genres
- Popular books carousel displaying top-rated titles
- Responsive design with smooth animations
- Quick navigation to browse and add book pages

### 📖 Browse Books
- View all books in the library with grid layout
- **Filter by Category**: Click category chips to filter books
- **Search Functionality**: Search books by title or author name in real-time
- **Combined Filtering**: Use category and search together for precise results
- Empty state handling when no books match filters
- Displays count of available books in selected category

### 🔍 Book Details
- Full book information display including:
  - Book cover image with fallback emoji
  - Title, author, and publication year
  - Star rating (visual display with stars)
  - Detailed description
  - Number of pages
  - Category badge
- Back navigation button
- Responsive detail layout
- Handles missing/invalid books gracefully

### ➕ Add Book
- Form-based interface to add new books to the library
- **Input Fields**:
  - Title (required)
  - Author (required)
  - Category (dropdown, required)
  - Description (required, min 20 chars)
  - Rating (0-5 scale, required)
  - Year (optional, validates year range)
  - Pages (optional, must be positive)
  - Cover URL (optional)
- **Real-time Validation**: Error messages clear as user types
- **Submit Feedback**: Loading state during submission
- **Redux Integration**: New books persist in application state
- Redirect to browse page after successful submission

### 🚫 404 Not Found Page
- Clean, user-friendly error page
- Shows the invalid URL that was accessed
- Link back to home page
- No navbar displayed (per specification)

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend Framework** | React 19 |
| **Build Tool** | Vite 5 |
| **Router** | React Router 7 |
| **State Management** | Redux Toolkit |
| **Styling** | CSS3 (Global + Component styles) |
| **Package Manager** | npm |

## 📋 Prerequisites

Before running this application, ensure you have:

- **Node.js**: v18.0 or higher ([Download](https://nodejs.org/))
- **npm**: v8.0 or higher (comes with Node.js)
- **Git**: For version control ([Download](https://git-scm.com/))
- **Text Editor/IDE**: VS Code recommended ([Download](https://code.visualstudio.com/))

### Verify Installation
```bash
node --version    # Should be v18.0+
npm --version     # Should be v8.0+
git --version     # Should be installed
```

## 📦 Installation & Setup

### Step 1: Clone the Repository
```bash
git clone https://github.com/DhanDx/online-library.git
cd online-library
```

### Step 2: Install Dependencies
```bash
npm install
```

This command installs all dependencies listed in `package.json`:
- React and React DOM
- React Router DOM
- Redux Toolkit and React Redux
- Vite and build tools
- ESLint for code quality

### Step 3: Verify Installation
```bash
npm list react react-dom vite react-router-dom @reduxjs/toolkit
```

## 🚀 Running the Application

### Development Server (Recommended for Development)
```bash
npm run dev
```

This starts the Vite development server with:
- **Hot Module Replacement (HMR)**: Changes auto-reload without full page refresh
- **Fast Refresh**: React component changes update instantly
- **Default URL**: http://localhost:5173/ (or next available port)

**Output:**
```
VITE v5.4.21  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h + enter to show help
```

### Access the Application
1. Open your browser
2. Navigate to `http://localhost:5173/`
3. The application loads with the home page
4. Make changes to files - they auto-reload in the browser

### Stop the Development Server
- Press `Ctrl + C` in the terminal
- Or close the terminal window

## 🏗️ Build for Production

### Build Optimized Assets
```bash
npm run build
```

This creates an optimized production bundle in the `dist/` directory with:
- Minified JavaScript and CSS
- Code splitting for optimal loading
- Asset optimization
- Source maps (optional)

**Output:**
```
dist/
├── index.html
├── assets/
│   ├── index-xxxxx.js (minified JavaScript)
│   └── index-xxxxx.css (minified CSS)
└── ...
```

### Preview Production Build Locally
```bash
npm run preview
```

This serves the production build locally at `http://localhost:4173/` to verify the optimized version works correctly before deployment.

### Deployment
The `dist/` folder is ready for deployment to:
- Netlify (drag & drop or connect repo)
- Vercel (connect repo)
- GitHub Pages (push dist folder)
- Any static hosting service (AWS S3, Firebase, etc.)

## 📁 Project Structure

```
online-library/
├── public/                 # Static assets (favicon, etc.)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar (all pages except 404)
│   │   └── BookCard.jsx        # Reusable book card component
│   │
│   ├── pages/
│   │   ├── Home.jsx            # Home page (hero, categories, popular books)
│   │   ├── BrowseBooks.jsx     # Browse/filter books page
│   │   ├── BookDetails.jsx     # Single book detail view
│   │   ├── AddBook.jsx         # Add new book form
│   │   └── NotFound.jsx        # 404 page (no navbar)
│   │
│   ├── store/
│   │   ├── store.js            # Redux store configuration
│   │   └── booksSlice.js       # Redux slice for books state
│   │
│   ├── data/
│   │   └── books.js            # Initial book data & categories
│   │
│   ├── styles/
│   │   ├── global.css          # Global CSS variables & styles
│   │   └── (component CSS in respective files)
│   │
│   ├── App.jsx                 # Root component with routing
│   ├── main.jsx                # React app entry point
│   ├── App.css                 # App styles
│   └── index.css               # Global styles
│
├── index.html                  # HTML entry point
├── package.json                # Project dependencies & scripts
├── package-lock.json           # Locked dependency versions
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint rules
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## 🛣️ Available Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Landing page with categories and popular books |
| `/books` | BrowseBooks | Browse all books with search and filter |
| `/books/:category` | BrowseBooks | Browse books in specific category |
| `/books/details/:id` | BookDetails | View detailed information for a book |
| `/add-book` | AddBook | Form to add new book to library |
| `*` | NotFound | 404 page for invalid routes |

## 🧠 Core Features Explained

### Category-Based Filtering
The app supports 6 book categories: Fiction, Non-Fiction, Sci-Fi, Mystery, Biography, and Fantasy. Users can:
- Click category cards on home page to filter books
- Use category chips on browse page for quick filtering
- See book count per category
- Clear filters to view all books

### Search Functionality
Real-time search across book titles and authors:
- Type in search box to filter books instantly
- Search works independently and combined with category filters
- Clear button appears when search has text
- Displays count of matching books

### Form Validation
The Add Book form includes comprehensive validation:
- **Required Fields**: Title, Author, Category, Description, Rating
- **Optional Fields**: Year (validates range), Pages (validates positive), Cover URL
- **Real-time Feedback**: Error messages display and clear as user types
- **Prevents Invalid Submission**: Form only submits when all validations pass

### State Management with Redux
Redux manages the global book list:
- Initial state populated from dummy data
- `addBook` action adds new books with unique IDs
- All components access books via `useSelector` hook
- Dispatch actions using `useDispatch` hook

## 📊 State Management

### Redux Store Structure
```javascript
{
  books: {
    list: [
      {
        id: number,
        title: string,
        author: string,
        category: string,
        description: string,
        rating: number (0-5),
        cover: string (URL),
        year: number,
        pages: number
      },
      // ... more books
    ]
  }
}
```

### Actions
- `addBook(bookData)`: Add new book to the beginning of the list with generated ID

### Selectors
- `state.books.list`: Access entire book list from any component

## 🔧 Development

### Available Scripts

| Script | Command | Purpose |
|--------|---------|---------|
| Dev Server | `npm run dev` | Start development server with HMR |
| Build | `npm run build` | Create optimized production build |
| Preview | `npm run preview` | Preview production build locally |
| Lint | `npm run lint` | Check code quality with ESLint |

### Code Quality
The project uses ESLint to maintain code standards:
```bash
npm run lint          # Check for linting errors
npm run lint -- --fix # Auto-fix fixable issues
```

### Best Practices Followed
- ✅ Component composition and reusability
- ✅ Proper React hooks usage (useState, useSelector, useDispatch)
- ✅ Redux for centralized state management
- ✅ React Router for client-side routing
- ✅ Responsive CSS design
- ✅ Comprehensive code comments
- ✅ Semantic HTML structure
- ✅ Accessibility considerations (aria labels, alt text)

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is occupied, Vite automatically tries the next available port.
```bash
# To specify a custom port:
npm run dev -- --port 3000
```

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and package-lock
rm -rf node_modules package-lock.json

# Reinstall fresh
npm install
```

### Hot Reload Not Working
1. Save the file you modified
2. Check browser console for errors
3. Try refreshing the browser manually (F5)
4. Restart dev server if issues persist

### Build Errors
```bash
# Clear Vite cache
rm -rf node_modules/.vite

# Rebuild
npm run build
```

### Redux State Not Persisting
- This app stores books in memory only
- State resets on page refresh
- To persist, implement localStorage or backend API

## 📝 Git Workflow

### Commits in This Repository
This repository includes meaningful commits demonstrating development progress:
- Initial project setup with Vite and React
- Component creation (Navbar, BookCard)
- Pages implementation (Home, Browse, Details, Add, NotFound)
- Redux store configuration
- State management setup
- Search and filter functionality
- Form validation implementation
- Styling and responsive design
- Comments and documentation

View commit history:
```bash
git log --oneline  # View commit history
git log --all --graph --oneline --decorate  # Visual tree
```

## 📄 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! To contribute:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the maintainers.

---

**Last Updated**: May 2026  
**Status**: Active Development
#   o n l i n e - l i b r a r y  
 #   o n l i n e - l i b r a r y  
 