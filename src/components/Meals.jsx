import React from 'react';
import { Link } from 'react-router-dom';
import { Skeleton } from '@/components/ui/skeleton';
import useMeals from '../useMeals';

const GRID =
  'grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] sm:gap-x-6 sm:gap-y-10';
// Padding leaves room for focus rings, which scrolling would clip. Scrollbar shows on hover
const ROW =
  '-mx-1 grid snap-x scroll-px-1 grid-flow-col auto-cols-[min(42%,240px)] gap-4 overflow-x-auto px-1 pt-1 pb-4 [scrollbar-color:transparent_transparent] hover:[scrollbar-color:var(--border)_transparent] [scrollbar-width:thin] sm:gap-6';

export const Status = ({ status, empty }) => (
  <p role="status" className={status === 'loading' ? 'sr-only' : 'py-10 text-muted-foreground'}>
    {status === 'loading' && 'Loading…'}
    {status === 'error' && 'Something went wrong. Check your connection and try again.'}
    {status === 'done' && empty}
  </p>
);

const Meals = ({ title, meals, status, empty = 'No recipes found.', row }) => (
  <section className="mb-16">
    <h2 className="mb-5 text-lg font-medium tracking-tight wrap-anywhere">{title}</h2>
    {!meals.length && <Status status={status} empty={empty} />}
    {status === 'loading' && (
      <div className={row ? ROW : GRID} aria-hidden="true">
        {Array.from({ length: row ? 8 : 12 }, (_, i) => (
          <Skeleton key={i} className="aspect-square rounded-lg" />
        ))}
      </div>
    )}
    {meals.length > 0 && (
      <ul className={row ? ROW : GRID}>
        {meals.map((m) => (
          <li key={m.idMeal} className="snap-start">
            <Link
              to={`/${m.idMeal}`}
              className="group block rounded-lg text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <img
                src={`${m.strMealThumb}/medium`}
                alt=""
                loading="lazy"
                className="mb-3 aspect-square w-full rounded-lg bg-muted object-cover transition-opacity group-hover:opacity-85"
              />
              <span className="wrap-anywhere">{m.strMeal}</span>
            </Link>
          </li>
        ))}
      </ul>
    )}
  </section>
);

export const Trending = () => (
  <Meals title="Trending" row {...useMeals('filter.php?a=Canadian')} />
);

export default Meals;
