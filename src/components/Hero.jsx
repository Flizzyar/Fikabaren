import { useNavigate } from 'react-router-dom'

export default function Hero() {
    const navigate = useNavigate()

    return (
        <div className="hero">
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
                <div className="hero-title">Välkommen till Fikabaren</div>
                <p className="hero-text">
                    Nybakat, nybryggt och alltid lika mysigt. Slå dig ner för en
                    riktig svensk fika.
                </p>
                <div
                    className="btn btn-primary"
                    onClick={() => navigate('/meny')}
                >
                    Se menyn
                </div>
            </div>
        </div>
    )
}
