import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchItems = useCallback(async (params = {}, signal) => {
    const { page = 1, limit = 20, q = '' } = params;
    const url = new URL('/api/items', window.location.origin);
    url.searchParams.set('page', page);
    url.searchParams.set('limit', limit);
    if (q) url.searchParams.set('q', q);

    setLoading(true);
    try {
      const res = await fetch(url, { signal });
      const json = await res.json();
      setItems(json.items);
      setTotal(json.total);
      setPage(json.page);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <DataContext.Provider value={{ items, fetchItems, total, page, loading }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);