import { useEffect, useState } from 'react'

export default function PromoBanner() {
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        // Hämta veckans erbjudande (simulerad fördröjning från CMS)
        const t = setTimeout(() => setVisible(true), 1800)
        return () => clearTimeout(t)
    }, [])

    if (!visible) return null

    return (
        <aside
            className="promo animate__animated animate__fadeInDown"
            aria-label="Veckans erbjudande"
        >
            <p>
                ☕ Veckans erbjudande: Kaffe + kanelbulle för 59 kr! Gäller
                t.o.m. söndag.
            </p>

            <button
                type="button"
                className="promo-close"
                onClick={() => setVisible(false)}
                aria-label="Stäng erbjudandet"
            >
                <span aria-hidden="true">✕</span>
            </button>
        </aside>
    )
}
