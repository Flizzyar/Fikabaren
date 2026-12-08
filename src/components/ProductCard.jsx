import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import Icon from './Icon'

export default function ProductCard({ product, loading = 'lazy' }) {
    const { add } = useCart()

    return (
        <article className="card">
            <Link
                to={`/meny/${product.id}`}
                aria-label={`Läs mer om ${product.name}`}
            >
                <img
                    src={product.image}
                    alt={product.name}
                    className="card-img"
                    width="1600"
                    height="1200"
                    loading={loading}
                />
            </Link>

            <div className="card-body">
                <h3 className="card-title">{product.name}</h3>
                <p className="card-desc">{product.description}</p>

                <div className="card-footer">
                    <span className="price">{formatPrice(product.price)}</span>

                    <button
                        type="button"
                        className="btn btn-icon"
                        onClick={() => add(product.id)}
                        aria-label={`Lägg ${product.name} i varukorgen`}
                    >
                        <Icon name="Plus" size={18} />
                    </button>
                </div>

                <Link
                    to={`/meny/${product.id}`}
                    className="read-more"
                    aria-label={`Läs mer om ${product.name}`}
                >
                    Läs mer
                </Link>
            </div>
        </article>
    )
}
