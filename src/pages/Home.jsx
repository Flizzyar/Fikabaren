import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import ReviewList from '../components/ReviewList'
import Newsletter from '../components/Newsletter'
import products from '../data/products'
import homeData from '../data/home-data.json'

export default function Home() {
    const [shownReviews, setShownReviews] = useState([])

    const favorites = homeData.favorites

    useEffect(() => {
        const timeout = setTimeout(() => {
            setShownReviews(homeData.latestReviews)
        }, 900)

        return () => clearTimeout(timeout)
    }, [])

    return (
        <div>
            <Hero />

            <section className="section intro">
                <h2>Bakat med kärlek sedan 1998</h2>
                <p className="lead">
                    Fikabaren är ett litet hantverksbageri mitt i stan. Vi bakar
                    på riktigt smör, mal vår egen kardemumma och brygger kaffe
                    från ett lokalt rosteri. Varmt välkommen in!
                </p>
            </section>

            <section className="section" aria-labelledby="favorites-title">
                <h2 id="favorites-title">Veckans favoriter</h2>
                <p className="muted">
                    Utvalda av våra gäster baserat på {homeData.reviewCount}{' '}
                    recensioner.
                </p>

                <div className="grid">
                    {favorites.map((p) => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>

                <Link to="/meny" className="read-more">
                    Läs mer
                </Link>
            </section>

            <section className="section split">
                <img
                    src="/images/about/interior.webp"
                    alt="Interiören på Fikabaren"
                    className="split-img"
                    width="1200"
                    height="800"
                    loading="lazy"
                />
                <div>
                    <h2>Ett vardagsrum för hela kvarteret</h2>
                    <p>
                        Hos oss får du gärna sitta kvar. Med 40 sittplatser,
                        gratis wifi och påtår på bryggkaffet har Fikabaren
                        blivit ett andra vardagsrum för både studenter,
                        barnfamiljer och pensionärer.
                    </p>
                    <Link to="/om-oss">Läs mer</Link>
                </div>
            </section>

            <section className="section" aria-labelledby="gallery-title">
                <h2 id="gallery-title">Från vårt Instagram</h2>
                <div className="gallery">
                    {products.slice(0, 8).map((p) => (
                        <img
                            key={p.id}
                            src={p.image}
                            alt={p.name}
                            width="1600"
                            height="1200"
                            loading="lazy"
                        />
                    ))}
                </div>
            </section>

            <section className="section" aria-labelledby="reviews-title">
                <h2 id="reviews-title">Det här säger våra gäster</h2>
                <ReviewList reviews={shownReviews} />
            </section>

            <section className="section">
                <Newsletter />
            </section>
        </div>
    )
}
