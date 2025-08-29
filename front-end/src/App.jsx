import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router";
import Home from "./pages/Home";
import AddSong from "./pages/AddSong";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function App() {
  return (
    <Router>
      <nav className="navbar navbar-expand-lg navbar-light bg-light mb-3">
        <div className="container">
          <Link className="navbar-brand" to="/">Spotify</Link>
          <div>
            <Link className="btn btn-primary me-2" to="/">Kho nhạc</Link>
            <Link className="btn btn-success" to="/add">Thêm bài hát</Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddSong />} />
      </Routes>
    </Router>
  );
}
