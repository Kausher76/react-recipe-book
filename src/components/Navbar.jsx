import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

const CUISINES = ['Indian', 'American', 'British', 'Chinese', 'Thai'];

const Navbar = () => {
  // Initial value is set by the script in public/index.html
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content =
      theme === 'dark' ? '#121413' : '#ffffff';
  }, [theme]);
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage blocked: the choice lasts until reload
    }
  };

  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    const query = new FormData(e.target).get('q').trim();
    if (query) navigate(`/search/${encodeURIComponent(query)}`);
  };

  return (
    <header className="header">
      <div className="nav">
        <Link className="logo" to="/">Recipe Book</Link>
        <form role="search" onSubmit={handleSubmit}>
          <input name="q" type="search" placeholder="Search recipes" aria-label="Search recipes" />
        </form>
        <nav aria-label="Cuisines">
          {CUISINES.map((c) => (
            <NavLink key={c} to={`/category/${c.toLowerCase()}`}>{c}</NavLink>
          ))}
        </nav>
        <button
          className="theme-toggle"
          type="button"
          onClick={toggleTheme}
          aria-label="Dark mode"
          aria-pressed={theme === 'dark'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
