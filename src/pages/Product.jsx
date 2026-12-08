import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import products, { categories } from '../data/products'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import ReviewList from '../components/ReviewList'
import ProductCard from '../components/ProductCard'
import Icon from '../components/Icon'
const reviewFiles = import.meta.glob('../data/reviews/by-product/*.json')

export default function Product() {
    const { id } = useParams()
    const [productReviews, setProductReviews] = useState([])
    const [reviewsLoaded, setReviewsLoaded] = useState(false)

    useEffect(() => {
        let cancelled = false

        setProductReviews([])
        setReviewsLoaded(false)

        const loadReviews = reviewFiles[`../data/reviews/by-product/${id}.json`]

        if (!loadReviews) {
            setReviewsLoaded(true)
            return
        }

        loadReviews()
            .then(({ default: data }) => {
                if (cancelled) return

                const filtered = data.sort(
                    (a, b) => new Date(b.date) - new Date(a.date)
                )

                setProductReviews(filtered)
                setReviewsLoaded(true)
            })
            .catch(() => {
                if (!cancelled) {
                    setReviewsLoaded(true)
                }
            })

        return () => {
            cancelled = true
        }
    }, [id])

    const { add } = useCart()
    const product = products.find((p) => p.id === id)

    if (!product) {
        return (
            <main className="page">
                <h1 className="page-title">Produkten hittades inte</h1>
                <Link to="/meny">Tillbaka till menyn</Link>
            </main>
        )
    }

    const avg = productReviews.length
        ? Math.round(
              (productReviews.reduce((sum, review) => sum + review.rating, 0) /
                  productReviews.length) *
                  10
          ) / 10
        : 0

    const related = products
        .filter((p) => p.category === product.category && p.id !== id)
        .slice(0, 3)

    return (
        <div className="page">
            <Link to="/meny" className="back">
                <Icon name="ArrowLeft" size={16} /> Tillbaka
            </Link>

            <article className="product">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-img"
                    width="1600"
                    height="1200"
                    loading="eager"
                />

                <div className="product-info">
                    <h1 className="page-title">{product.name}</h1>

                    <div className="muted">
                        {categories[product.category]} ·
                        <span className="sr-only"> Betyg: </span>★ {avg} (
                        {productReviews.length} omdömen)
                    </div>

                    <p className="product-desc">{product.description}</p>

                    <div className="price big">
                        {formatPrice(product.price)}
                    </div>

                    {product.allergens.length > 0 && (
                        <p className="allergens">
                            Innehåller: {product.allergens.join(', ')}
                        </p>
                    )}

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => add(product.id)}
                    >
                        <Icon name="ShoppingBag" size={18} />
                        Lägg i varukorgen
                    </button>
                </div>
            </article>

            {related.length > 0 && (
                <section className="section">
                    <h2>Du kanske också gillar</h2>
                    <div className="grid">
                        {related.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            )}

            <section className="section">
                <h2>Omdömen</h2>

                {reviewsLoaded ? (
                    <ReviewList reviews={productReviews.slice(0, 5)} />
                ) : (
                    <p className="muted" role="status">
                        Laddar omdömen...
                    </p>
                )}
            </section>
        </div>
    )
}
