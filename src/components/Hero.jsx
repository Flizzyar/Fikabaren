import { Link } from 'react-router-dom'

export default function Hero() {
    return (
        <section className="hero" aria-labelledby="hero-title">
            <picture>
                <source
                    media="(max-width: 800px)"
                    srcSet="/images/hero-mobile.webp"
                />
                <img
                    src="/images/hero.webp"
                    alt=""
                    className="hero-image"
                    width="2559"
                    height="1564"
                    loading="eager"
                    fetchPriority="high"
                />
            </picture>

            <div className="hero-overlay">
                <h1
                    id="hero-title"
                    className="hero-title animate__animated animate__fadeInUp"
                >
                    Välkommen till Fikabaren
                </h1>

                <p className="hero-text">
                    Nybakat, nybryggt och alltid lika mysigt. Slå dig ner för en
                    riktig svensk fika.
                </p>

                <Link to="/meny" className="btn btn-primary">
                    Se menyn
                </Link>
            </div>
        </section>
    )
}
