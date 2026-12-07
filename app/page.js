'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import AddEntry from '@/components/AddEntry';
import styles from './page.module.css';

export default function HomePage() {
  const [categories, setCategories] = useState(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState('');

  async function refresh() {
    setError(false);
    try {
      const response = await fetch('/api/categories', { cache: 'no-store' });
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error();
      setCategories(data);
    } catch {
      setError(true);
    }
  }

  useEffect(() => { refresh(); }, []);
  const term = query.trim().toLowerCase();
  const visible = (categories || []).map(category => ({
    ...category,
    items: (category.items || []).filter(item =>
      category.name.toLowerCase().includes(term) || item.name.toLowerCase().includes(term))
  })).filter(category => category.items.length || category.name.toLowerCase().includes(term));

  return (
    <main className={styles.page}>
      <header className={styles.bar}>
        <a href="/" className={styles.brand}><i aria-hidden="true">⌁</i> Review and Me</a>
        <a href="https://www.maxjann.com">Jann Software ↗</a>
      </header>
      <section className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.label}>Aurie’s field guide</p>
          <h1>Review<br/><em>and Me.</em></h1>
          <p>Books, games, movies, and everything else worth a second look. Pick a subject and leave your take.</p>
          <a className={styles.cta} href="#roost">Explore the roost <span>↓</span></a>
        </div>
        <figure className={styles.portrait}>
          <img src="/images/aurie.webp" alt="Aurie, a bronze-feathered cyberbird with a luminous cyan eye and moss along her metal wing." fetchPriority="high" width="1024" height="1024"/>
          <figcaption>Aurie <span>/ Cyberbird</span></figcaption>
        </figure>
      </section>
      <section id="roost" className={styles.index}>
        <div className={styles.tools}>
          <div><p className={styles.label}>Review index</p><h2>The roost</h2></div>
          <input aria-label="Search categories and items" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search categories or items…"/>
        </div>
        {error && <p role="alert">The index couldn’t load. <button onClick={refresh}>Try again</button></p>}
        {!categories && !error && <p role="status">Loading the roost…</p>}
        {categories && !visible.length && <p role="status">{term ? 'No matches. Try another search.' : 'Create the first category below.'}</p>}
        <div className={styles.grid}>
          {visible.map(category => (
            <article key={category._id} className={styles.card}>
              <h3>{category.name}</h3>
              <div className={styles.links}>{category.items.map(item => <Link key={item._id} href={'/items/' + item._id}>{item.name}</Link>)}</div>
              <AddEntry categoryId={category._id} onAdd={refresh}/>
            </article>
          ))}
        </div>
        <AddEntry onAdd={refresh}/>
      </section>
    </main>
  );
}
