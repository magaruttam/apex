import { REVIEWS } from '../data.ts'

/** Real students in their own words, on the homepage after the classes. */
export function Reviews() {
  // Nothing shows until real reviews are added to REVIEWS in src/data.ts (name, course, their
  // words, and a result if they agree). Never fill this with made-up ones.
  if (REVIEWS.length === 0) return null

  return (
    <section className="wrap reviews" aria-labelledby="reviews-title">
      <h2 id="reviews-title">What our students say</h2>
      <div className="review-list">
        {REVIEWS.map((r) => (
          <figure className="review" key={r.name}>
            <blockquote>
              <p>{r.quote}</p>
            </blockquote>
            <figcaption>
              <strong>{r.name}</strong>
              <span>{r.course}</span>
              {r.result && <span className="review-result">{r.result}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
