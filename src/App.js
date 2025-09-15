import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import DataTable from './Components/DataTable/DataTable';
import './App.scss';

function App() {
  return (
    <Router>
      <div className="App d-flex flex-column min-vh-100">
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
          <div className="container">
            <Link className="navbar-brand d-flex align-items-center" to="/">
              <i className="bi bi-table me-2"></i>
              React Data Table
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Home</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/table">Table</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow-1 py-4">
          <div className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/table" element={<DataTable />} />
            </Routes>
          </div>
        </main>

        {/* Footer */}
        <footer className="footer mt-auto py-3 bg-light">
          <div className="container text-center">
            <span className="text-muted">
              React Data Table with Filtering, Searching, Sorting, and Pagination
            </span>
          </div>
        </footer>
      </div>
    </Router>
  );
}

// Simple Home Page
function Home() {
  return (
    <div className="text-center py-5">
      <h1>Welcome to React Data Table</h1>
      <p className="lead">
        Click <Link to="/table">here</Link> to view the interactive data table.
      </p>
    </div>
  );
}

export default App;
