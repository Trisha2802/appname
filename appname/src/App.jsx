import React from "react";
import BookViewer from "./components/bookviewer";

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>My Flipbook</h1>
        <p className="subtitle">Open your PDF as a page-turning book</p>
      </header>
      <BookViewer />
      <footer className="app-footer">
        <span>Replace public/book.pdf with your own PDF.</span>
      </footer>
    </div>
  );
}


