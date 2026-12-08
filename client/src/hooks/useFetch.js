import { useCallback, useEffect, useState } from 'react';
import { apiGet } from '../api/client.js';

export function useFetch(endpoint) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(endpoint));
  const [error, setError] = useState(null);
  const [errorStatus, setErrorStatus] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => {
    setReloadKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!endpoint) {
      setData(null);
      setLoading(false);
      setError(null);
      setErrorStatus(null);
      return undefined;
    }

    const controller = new AbortController();
    let active = true;

    setLoading(true);
    setError(null);
    setErrorStatus(null);

    apiGet(endpoint, { signal: controller.signal })
      .then((result) => {
        if (active) {
          setData(result);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        if (active) {
          setError(err.message || 'Something went wrong.');
          setErrorStatus(err.status ?? null);
          setLoading(false);
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [endpoint, reloadKey]);

  return { data, loading, error, errorStatus, refetch };
}
