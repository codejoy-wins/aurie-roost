'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from '@/app/page.module.css';

export default function CategoryMagic({ elam }) {
  const [category, setCategory] = useState(null);
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const response = await fetch('/api/categories');
        if (!response.ok) return;
        const categories = await response.json();
        if (active) setCategory(categories.find(entry => entry._id === elam));
      } catch {
        // The current review stays available when related items cannot load.
      }
    }
    load();
    return () => { active = false; };
  }, [elam]);
  if (!category) return null;
  return <nav aria-label={'Items in ' + category.name}>
    <h2>{category.name}</h2>
    <div className={styles.links}>{category.items.map(item =>
      <Link key={item._id} href={'/items/' + item._id}>{item.name}</Link>
    )}</div>
  </nav>;
}
