import { useState } from 'react'

export default function PromoBanner() {
    const [visible, setVisible] = useState(true)

    if (!visible) return null

    return (
        <div className="promo-container">
            <div className="promo animate__animated animate__fadeInDown">
                <span>
                    ☕ Veckans erbjudande: Kaffe + kanelbulle för 59 kr! Gäller
                    t.o.m. söndag.
                </span>
                <span className="promo-close" onClick={() => setVisible(false)}>
                    ✕
                </span>
            </div>
        </div>
    )
}
