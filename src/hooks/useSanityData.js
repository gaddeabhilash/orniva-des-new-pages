import { useState, useEffect } from 'react';
import { sanityClient } from '../lib/sanity';

/**
 * Fetch data from Sanity with an immediate fallback to hardcoded defaults.
 * If Sanity returns null, undefined, or an empty array, the fallback is kept.
 */
export function useSanityData(query, fallback, params) {
  const [data, setData] = useState(fallback);
  const paramsKey = params ? JSON.stringify(params) : '';

  useEffect(() => {
    let isMounted = true;
    const parsedParams = paramsKey ? JSON.parse(paramsKey) : undefined;

    sanityClient
      .fetch(query, parsedParams)
      .then((result) => {
        if (!isMounted) return;
        const isEmptyArray = Array.isArray(result) && result.length === 0;
        if (result !== null && result !== undefined && !isEmptyArray) {
          setData(result);
        }
      })
      .catch((err) => {
        // Silently keep fallback data so the site never breaks
        if (import.meta.env.DEV) {
          console.warn('Sanity fetch failed, using fallback data:', err?.message || err);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [query, paramsKey]);

  return data;
}
