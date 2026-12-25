import React from 'react';
import { useParams } from 'react-router-dom';
import Meals, { Trending } from './Meals';
import useMeals from '../useMeals';

// The API returns nothing for these two by cuisine name, only by country
const COUNTRY = { indian: 'India', american: 'United States' };

const Category = () => {
  const { name } = useParams();
  const area = COUNTRY[name.toLowerCase()] || name;
  const result = useMeals(`filter.php?a=${encodeURIComponent(area)}`);

  return (
    <>
      <Meals title={`${name[0].toUpperCase()}${name.slice(1)} recipes`} {...result} />
      <Trending />
    </>
  );
};

export default Category;
