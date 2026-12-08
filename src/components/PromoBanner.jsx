import { useState } from 'react'

export default function PromoBanner() {
    const [visible, setVisible] = useState(true)

    if (!visible) return null

    return (
        <div className="promo-container">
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
        </div>
    )
}
