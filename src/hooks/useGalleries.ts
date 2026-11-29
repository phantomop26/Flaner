import { useEffect, useState } from 'react';
import { Gallery } from '@/types';
import { galleryApi } from '@/lib/api/client';

export const useGalleries = () => {
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGalleries = async () => {
      try {
        setLoading(true);
        const data = await galleryApi.getAll();
        setGalleries(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch galleries');
      } finally {
        setLoading(false);
      }
    };

    fetchGalleries();
  }, []);

  return { galleries, loading, error };
};

export const useGallerySearch = (query: string) => {
  const [results, setResults] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const searchGalleries = async () => {
      try {
        setLoading(true);
        const data = await galleryApi.search(query);
        setResults(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Search failed');
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(searchGalleries, 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  return { results, loading, error };
};
