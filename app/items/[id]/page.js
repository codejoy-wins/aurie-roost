import { itemById } from '@/lib/roost';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import CategoryMagic from '@/components/CategoryMagic';
import CommentForm from '@/components/CommentForm';
import styles from '../../page.module.css';

export default async function ItemPage({ params }) {
  const { id } = await params;
  const item = await itemById(id);

  if (!item) notFound();

  return (
    <main className={styles.page}>
      <header className={styles.bar}>
        <Link href="/" className={styles.brand}>
          <img
            className={styles.brandMark}
            src="/images/moltendelta.png"
            alt=""
            width="44"
            height="44"
          />
          Review and Me
        </Link>
        <Link href="/#roost">← The roost</Link>
      </header>

      <div className={styles.detail}>
        <p className={styles.label}>Aurie’s field guide</p>
        <h1>{item.name}</h1>

        <section className={styles.notes}>
          <h2>Field notes</h2>
          {item.comments?.length ? (
            item.comments.map(comment => (
              <article key={String(comment._id)}>
                <small>
                  {comment.author} · {new Date(comment.createdAt).toLocaleDateString('en-US')}
                </small>
                <p>{comment.text}</p>
              </article>
            ))
          ) : (
            <p>What’s one thing someone should know about this?</p>
          )}

          <CommentForm itemId={id} />
        </section>

        <CategoryMagic elam={String(item.category)} />
      </div>
    </main>
  );
}