import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import Meals, { Trending } from './Meals';
import useMeals from '../useMeals';

const Home = () => {
  const { meals, status } = useMeals('search.php?s=');
  const [featured, ...popular] = meals;

  return (
    <>
      <h1 className="sr-only">Recipes</h1>
      {status === 'loading' && <Skeleton className="mb-16 h-[min(45vh,28rem)] rounded-lg" />}
      {featured && (
        <section className="mb-16 grid gap-6 md:grid-cols-2 md:gap-12">
          <img
            src={featured.strMealThumb}
            alt=""
            className="aspect-4/3 max-h-[60vh] w-full rounded-lg bg-muted object-cover"
          />
          <div className="flex flex-col items-start justify-center gap-4">
            <h2 className="text-3xl font-medium tracking-tight text-balance wrap-anywhere md:text-5xl">
              {featured.strMeal}
            </h2>
            <Button asChild variant="link" className="h-10 px-0 text-base has-data-[icon=inline-end]:pr-0">
              <Link to={`/${featured.idMeal}`}>
                View recipe <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </section>
      )}
      <Trending />
      <Meals title="Popular" meals={popular} status={status} />
    </>
  );
};

export default Home;
