import { fromNow } from '../utils/format'
import Icon from './Icon'

export default function ReviewList({ reviews }) {
    return (
        <div className="reviews">
            {reviews.map((r) => (
                <article key={r.id} className="review">
                    <div
                        className="stars"
                        style={{ color: '#f2c94c' }}
                        aria-label={`Betyg ${r.rating} av 5`}
                    >
                        <span className="sr-only">Betyg {r.rating} av 5</span>

                        <span aria-hidden="true">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Icon
                                    key={i}
                                    name="Star"
                                    size={16}
                                    fill={
                                        i < r.rating ? 'currentColor' : 'none'
                                    }
                                />
                            ))}
                        </span>
                    </div>

                    <p className="review-text">”{r.text}”</p>

                    <div className="review-meta">
                        {r.author} · {fromNow(r.date)}
                    </div>
                </article>
            ))}
        </div>
    )
}
