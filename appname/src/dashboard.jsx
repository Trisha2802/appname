import React from "react";
import "./App.css";

function Dashboard() {
  return (
    <div>
      {/* Sidebar */}
      <div className="sidebar">
        <h2>BOOKSTORY</h2>
        <ul>
          <li>Dashboard</li>
          <li>On Loan</li>
          <li>Discover</li>
          <li>Genres</li>
          <li>Library Events</li>
        </ul>

        <div className="event-box">
          <h4>Words on Wednesday</h4>
          <p>Register for our ongoing programs as well as more health and wellness.</p>
          <button>Register</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="header">
          <div className="search-bar">
            <input type="text" placeholder="Search for your next book..." />
          </div>
          <div className="profile">
            <span>Ada Lovelace</span>
          </div>
        </div>

        {/* Banner */}
        <div className="banner">
          <h2>Black History Month</h2>
          <p>
            From firebrand fiction to cultural history, and from seminal lives to inspiring volumes for children, we’re celebrating classic works and contemporary triumphs from the best black authors and commentators.
          </p>
          <button>Find out more</button>
        </div>

        {/* On Loan */}
        <div className="section">
          <h3>On Loan</h3>
          <div className="book-list">
            <div className="book">
              <img src="https://covers.openlibrary.org/b/id/11102258-L.jpg" alt="book" />
              <p>A Promised Land</p>
            </div>
            <div className="book">
              <img src="https://covers.openlibrary.org/b/id/8232001-L.jpg" alt="book" />
              <p>Write Who You Are</p>
            </div>
            <div className="book">
              <img src="https://covers.openlibrary.org/b/id/8231856-L.jpg" alt="book" />
              <p>Wuthering Heights</p>
            </div>
          </div>
        </div>

        {/* Reserved Books */}
        <div className="section">
          <h3>Reserved Books</h3>
          <ul>
            <li>The Secret Lives of Colours</li>
            <li>Here the Dark</li>
            <li>Klara and the Sun</li>
          </ul>
        </div>

        {/* Favourite Authors */}
        <div className="section">
          <h3>Favourite Authors</h3>
          <ul>
            <li>Emily Brontë</li>
            <li>Alice Walker</li>
            <li>Chinua Achebe</li>
          </ul>
        </div>

        {/* Popular Reads */}
        <div className="section">
          <h3>Popular Reads</h3>
          <ul>
            <li>A Passage North</li>
            <li>The Sweetness of Water</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;