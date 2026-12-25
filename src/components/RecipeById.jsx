import React from 'react';
import { useParams } from 'react-router-dom';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Status, Trending } from './Meals';
import useMeals from '../useMeals';

const HEADING = 'mb-4 break-after-avoid text-lg font-medium tracking-tight';

const RecipeById = () => {
  const { idMeal } = useParams();
  const { meals: [meal], status } = useMeals(`lookup.php?i=${encodeURIComponent(idMeal)}`);

  return (
    <>
      {!meal && <Status status={status} empty="Recipe not found." />}
      {status === 'loading' && <Skeleton className="mb-16 h-[60vh] rounded-lg" />}
      {meal && (
        <article className="mb-20 grid gap-8 md:gap-y-12 md:grid-cols-2 md:gap-x-12">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="aspect-4/3 w-full rounded-lg bg-muted object-cover md:max-h-[60vh]"
          />
          <header className="flex flex-col items-start gap-4 self-center">
            <p className="text-sm text-muted-foreground">
              {[meal.strArea, meal.strCategory].filter(Boolean).join(' · ')}
            </p>
            <h1 className="text-3xl font-medium tracking-tight text-balance wrap-anywhere md:text-5xl">
              {meal.strMeal}
            </h1>
            {meal.strYoutube && (
              <Button asChild variant="link" className="h-10 px-0 text-base has-data-[icon=inline-start]:pl-0">
                <a href={meal.strYoutube} target="_blank" rel="noreferrer">
                  <Play data-icon="inline-start" /> Watch video
                </a>
              </Button>
            )}
          </header>
          {/* One flow, so a long method continues under the ingredients */}
          <div className="recipe-body gap-12 md:col-span-2 md:columns-2 2xl:columns-3">
            <section className="mb-8 break-inside-avoid">
              <h2 className={HEADING}>Ingredients</h2>
              <ul>
                {getIngredients(meal).map(({ name, measure }, i) => (
                  <li key={i} className="grid grid-cols-[minmax(6rem,1fr)_3fr] gap-4 py-1.5">
                    <span className="text-muted-foreground">{measure}</span>
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="method">
              <h2 className={HEADING}>Method</h2>
              {getSteps(meal.strInstructions || '').map((p, i) => (
                <p key={i} className="mb-4 leading-7 wrap-anywhere [orphans:3] [widows:3]">{p}</p>
              ))}
            </section>
          </div>
        </article>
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
