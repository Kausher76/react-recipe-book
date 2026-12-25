import React from 'react';
import { Link } from 'react-router-dom';
import Meals, { Trending } from './Meals';
import useMeals from '../useMeals';

const Home = () => {
  const { meals, status } = useMeals('search.php?s=');
  const [featured, ...popular] = meals;

  return (
    <>
      <h1 className="sr-only">Recipes</h1>
      {featured && (
        <Link className="hero" to={`/${featured.idMeal}`}>
          <img src={featured.strMealThumb} alt="" />
          <div>
            <p className="muted">Featured recipe</p>
            <h2>{featured.strMeal}</h2>
            <span className="button">View recipe</span>
          </div>
        </Link>
      )}
      <Trending />
      <Meals title="Popular" meals={popular} status={status} />
    </>
  );
};

export default Home;
