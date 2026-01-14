import React, { useEffect, useState } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';

const styles = {
  container: { padding: 20, maxWidth: 600, margin: '0 auto' },
  search: { width: '100%', padding: 10, fontSize: 16, marginBottom: 16, border: '1px solid #ccc', borderRadius: 4 },
  list: { listStyle: 'none', padding: 0, margin: 0, border: '1px solid #eee', borderRadius: 4 },
  row: { padding: '12px', borderBottom: '1px solid #f0f0f0' },
  link: { color: '#333', textDecoration: 'none' },
  pagination: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, marginTop: 16 },
  btn: { padding: '8px 16px', cursor: 'pointer' },
  skeleton: { height: 20, background: '#eee', borderRadius: 4, margin: '8px 12px', animation: 'pulse 1s infinite' }
};

function Items() {
  const { items, fetchItems, total, page, loading } = useData();
  const [search, setSearch] = useState('');
  const limit = 20;
  const totalPages = Math.ceil(total / limit);

  useEffect(() => {
    const controller = new AbortController();
    fetchItems({ page: 1, q: search }, controller.signal).catch(() => {});
    return () => controller.abort();
  }, [fetchItems, search]);

  const goToPage = (p) => fetchItems({ page: p, q: search });

  const Skeleton = () => (
    <div>
      {[...Array(5)].map((_, i) => <div key={i} style={styles.skeleton} />)}
      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }`}</style>
    </div>
  );

  return (
    <div style={styles.container}>
      <input
        type="text"
        placeholder="Search items..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={styles.search}
        aria-label="Search items"
      />
      {loading ? (
        <Skeleton />
      ) : items.length === 0 ? (
        <p>No items found</p>
      ) : (
        <ul style={styles.list}>
          {items.map(item => (
            <li key={item.id} style={styles.row}>
              <Link to={'/items/' + item.id} style={styles.link}>{item.name}</Link>
            </li>
          ))}
        </ul>
      )}
      {totalPages > 0 && (
        <div style={styles.pagination}>
          <button style={styles.btn} disabled={page <= 1} onClick={() => goToPage(page - 1)} aria-label="Previous page">Prev</button>
          <span>Page {page} of {totalPages}</span>
          <button style={styles.btn} disabled={page >= totalPages} onClick={() => goToPage(page + 1)} aria-label="Next page">Next</button>
        </div>
      )}
    </div>
  );
}

export default Items;