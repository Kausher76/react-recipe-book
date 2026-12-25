import { useEffect, useState } from 'react';

const API = 'https://www.themealdb.com/api/json/v1/1/';

// status: 'loading' | 'error' | 'done'
const useMeals = (path) => {
  const [result, setResult] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    fetch(API + path, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      // The API sends null (or an error string) when nothing matches
      .then(({ meals }) =>
        setResult({ path, status: 'done', meals: Array.isArray(meals) ? meals : [] })
      )
      .catch(() => {
        if (!controller.signal.aborted) setResult({ path, status: 'error', meals: [] });
      });
    return () => controller.abort();
  }, [path]);

  // Ignore results that belong to the previous path
  return result.path === path ? result : { status: 'loading', meals: [] };
};

export default useMeals;
