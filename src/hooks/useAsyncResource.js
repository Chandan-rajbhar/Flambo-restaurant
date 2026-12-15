import { useCallback, useEffect, useRef, useState } from 'react';

const resourceCache = new Map();

/**
 * Loads an async or synchronous resource with in-memory caching so
 * skeletons only appear while cold data is loading and never flash
 * once data has already been fetched.
 */
export const useAsyncResource = (
  key,
  fetcher,
  { initialDelayMs = 260, enabled = true } = {}
) => {
  const fetcherRef = useRef(fetcher);
  useEffect(() => {
    fetcherRef.current = fetcher;
  });

  const [attempt, setAttempt] = useState(0);
  const hasCached = Boolean(key && resourceCache.has(key));

  const [state, setState] = useState(() => ({
    data: hasCached ? resourceCache.get(key) : null,
    isLoading: enabled && !hasCached,
    error: null,
  }));

  const retry = useCallback(() => {
    if (key) {
      resourceCache.delete(key);
    }
    setState({ data: null, isLoading: true, error: null });
    setAttempt((n) => n + 1);
  }, [key]);

  useEffect(() => {
    if (!enabled) return undefined;
    if (key && resourceCache.has(key)) return undefined;

    let cancelled = false;

    const timer = setTimeout(async () => {
      try {
        const result = await fetcherRef.current();
        if (cancelled) return;
        if (key) {
          resourceCache.set(key, result);
        }
        setState({ data: result, isLoading: false, error: null });
      } catch (err) {
        if (cancelled) return;
        setState({
          data: null,
          isLoading: false,
          error:
            err instanceof Error
              ? err.message
              : 'Unable to load content. Please try again.',
        });
      }
    }, initialDelayMs);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [key, enabled, initialDelayMs, attempt]);

  if (hasCached) {
    return {
      data: resourceCache.get(key),
      isLoading: false,
      error: null,
      retry,
    };
  }

  return {
    data: state.data,
    isLoading: state.isLoading,
    error: state.error,
    retry,
  };
};

export const clearResourceCache = (key) => {
  if (key) {
    resourceCache.delete(key);
  } else {
    resourceCache.clear();
  }
};
