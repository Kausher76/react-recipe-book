import React from 'react';
import { Link } from 'react-router-dom';
import useMeals from '../useMeals';

export const Status = ({ status, empty }) => (
  <p className="status" role="status">
    {status === 'loading' && 'Loading…'}
    {status === 'error' && 'Something went wrong. Check your connection and try again.'}
    {status === 'done' && empty}
  </p>
);

const Meals = ({ title, meals, status, empty = 'No recipes found.', row }) => (
  <section className="section">
    <h2>{title}</h2>
    {meals.length ? (
      <ul className={row ? 'row' : 'grid'}>
        {meals.map((m) => (
          <li key={m.idMeal}>
            <Link className="card" to={`/${m.idMeal}`}>
              <img src={`${m.strMealThumb}/medium`} alt="" loading="lazy" />
              <span>{m.strMeal}</span>
            </Link>
          </li>
        ))}
      </ul>
    ) : (
      <Status status={status} empty={empty} />
    )}
  </section>
);

export const Trending = () => (
  <Meals title="Trending" row {...useMeals('filter.php?a=Canadian')} />
);

export default Meals;
