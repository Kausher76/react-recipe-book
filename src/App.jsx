import React, { useEffect } from 'react';
import {
  BrowserRouter as Router, Routes, Route, useLocation, useNavigationType,
} from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import RecipeById from './components/RecipeById';
import Category from './components/Category';
import Search from './components/Search';

// Start new pages at the top, but let back/forward keep their position
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    if (type !== 'POP') window.scrollTo(0, 0);
  }, [pathname, type]);
  return null;
};

const App = () => (
  <Router>
    <ScrollToTop />
    <Navbar />
    <main className="px-4 py-6 md:px-8 lg:px-10">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:idMeal" element={<RecipeById />} />
        <Route path="/category/:name" element={<Category />} />
        <Route path="/search/:name" element={<Search />} />
      </Routes>
    </main>
  </Router>
);

export default App;
