import { useState } from 'react'

export default function Newsletter() {
    const [email, setEmail] = useState('')
    const [done, setDone] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()

        if (email.trim()) {
            setDone(true)
        }
    }

    return (
        <section className="newsletter" aria-labelledby="newsletter-title">
            <h2 id="newsletter-title">Få veckans bakverk i inkorgen</h2>

            {done ? (
                <p role="status">Tack! Vi hör av oss snart.</p>
            ) : (
                <form className="newsletter-form" onSubmit={handleSubmit}>
                    <label htmlFor="newsletter-email">Din e-postadress</label>

                    <input
                        id="newsletter-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="Din e-postadress"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <button type="submit" className="btn btn-primary">
                        Prenumerera
                    </button>
                </form>
            )}
        </section>
    )
}
