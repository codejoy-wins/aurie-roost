'use client';

import { useState } from 'react';

export default function AddEntry({ categoryId, onAdd }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const type = categoryId ? 'item' : 'category';

  async function submit(event) {
    event.preventDefault();
    if (!name.trim() || pending) return;
    setPending(true);
    setError('');
    try {
      const response = await fetch(categoryId ? '/api/items' : '/api/categories', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), categoryId })
      });
      if (!response.ok) throw new Error();
      setName('');
      setOpen(false);
      await onAdd();
    } catch {
      setError('Couldn’t save the ' + type + '. Please try again.');
    } finally {
      setPending(false);
    }
  }

  if (!open) return <button onClick={() => setOpen(true)}>+ Add {type}</button>;
  return <form onSubmit={submit}>
    <input autoFocus required aria-label={'New ' + type + ' name'} placeholder={'New ' + type + ' name'} value={name} onChange={e => setName(e.target.value)}/>
    <button disabled={pending || !name.trim()}>Save</button>
    <button type="button" disabled={pending} onClick={() => { setError(''); setOpen(false); }}>Cancel</button>
    {error && <p role="alert">{error}</p>}
  </form>;
}
