import React from 'react';
import { useParams } from 'react-router-dom';
import Meals, { Trending } from './Meals';
import useMeals from '../useMeals';

const Search = () => {
  const { name } = useParams();
  const result = useMeals(`search.php?s=${encodeURIComponent(name)}`);

  return (
    <>
      <Meals
        title={`Results for “${name}”`}
        empty="No recipes found. Try a different search."
        {...result}
      />
      <Trending />
    </>
  );
};

export default Search;
