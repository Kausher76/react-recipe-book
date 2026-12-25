import React from 'react';
import { useParams } from 'react-router-dom';
import { Status, Trending } from './Meals';
import useMeals from '../useMeals';

const RecipeById = () => {
  const { idMeal } = useParams();
  const { meals: [meal], status } = useMeals(`lookup.php?i=${encodeURIComponent(idMeal)}`);

  return (
    <>
      {meal ? (
        <article className="recipe">
          <img className="recipe-image" src={meal.strMealThumb} alt={meal.strMeal} />
          <header>
            <p className="muted">
              {[meal.strArea, meal.strCategory].filter(Boolean).join(' · ')}
            </p>
            <h1>{meal.strMeal}</h1>
            {meal.strYoutube && (
              <a className="button" href={meal.strYoutube} target="_blank" rel="noreferrer">
                Watch video
              </a>
            )}
          </header>
          <div className="recipe-body">
            <section className="ingredients">
              <h2>Ingredients</h2>
              <ul>
                {getIngredients(meal).map(({ name, measure }, i) => (
                  <li key={i}>
                    <span>{name}</span>
                    <span className="muted">{measure}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="method">
              <h2>Method</h2>
              {getSteps(meal.strInstructions || '').map((p, i) => <p key={i}>{p}</p>)}
            </section>
          </div>
        </article>
      ) : (
        <Status status={status} empty="Recipe not found." />
      )}
      <Trending />
    </>
  );
};

// Some recipes put the step number ("2" or "STEP 2") on its own line; join it to its step
const getSteps = (text) => {
  const steps = text
    .replace(/^[ \t]*(?:step[ \t]*)?(\d+)[.):]?[ \t]*[\r\n]+/gim, '$1. ')
    .split(/[\r\n]+/)
    .filter((p) => p.trim());
  // ...and some leave the number off the first step only
  if (steps[1]?.startsWith('2. ') && !/^\d/.test(steps[0])) steps[0] = `1. ${steps[0]}`;
  return steps;
};

const getIngredients = (meal) => {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    if (name) ingredients.push({ name, measure: meal[`strMeasure${i}`]?.trim() });
  }
  return ingredients;
};

export default RecipeById;
