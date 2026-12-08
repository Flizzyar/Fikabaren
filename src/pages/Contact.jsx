import { useState } from 'react'

export default function Contact() {
    const [sent, setSent] = useState(false)
    const [form, setForm] = useState({
        name: '',
        email: '',
        subject: 'bestallning',
        message: ''
    })

    const update = (field) => (e) =>
        setForm({ ...form, [field]: e.target.value })

    const handleSubmit = (e) => {
        e.preventDefault()
        setSent(true)
    }

    return (
        <div className="page">
            <h1 className="page-title">Kontakta oss</h1>

            <div className="contact">
                <section>
                    <p>
                        Vill du beställa tårta, boka lokalen eller bara säga
                        hej? Fyll i formuläret så svarar vi inom ett dygn.
                    </p>

                    {sent ? (
                        <p className="success" role="status">
                            Tack för ditt meddelande, {form.name}! Vi återkommer
                            snart.
                        </p>
                    ) : (
                        <form className="form" onSubmit={handleSubmit}>
                            <label htmlFor="contact-name">Namn</label>
                            <input
                                id="contact-name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                placeholder="Namn"
                                value={form.name}
                                onChange={update('name')}
                                required
                            />

                            <label htmlFor="contact-email">E-post</label>
                            <input
                                id="contact-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="E-post"
                                value={form.email}
                                onChange={update('email')}
                                required
                            />

                            <label htmlFor="contact-subject">Ämne</label>
                            <select
                                id="contact-subject"
                                name="subject"
                                value={form.subject}
                                onChange={update('subject')}
                            >
                                <option value="bestallning">
                                    Tårtbeställning
                                </option>
                                <option value="bokning">Boka lokalen</option>
                                <option value="ovrigt">Övrigt</option>
                            </select>

                            <label htmlFor="contact-message">Meddelande</label>
                            <textarea
                                id="contact-message"
                                name="message"
                                placeholder="Meddelande"
                                rows={6}
                                value={form.message}
                                onChange={update('message')}
                                required
                            />

                            <button type="submit" className="btn btn-primary">
                                Skicka
                            </button>
                        </form>
                    )}
                </section>

                <section aria-label="Kontaktuppgifter">
                    <p>
                        <b>Adress:</b> Kanelgatan 12, 123 45 Bullerby
                    </p>
                    <p>
                        <b>Telefon:</b> 012-345 67 89
                    </p>
                    <p>
                        <b>E-post:</b> hej@fikabaren.se
                    </p>

                    <iframe
                        className="map"
                        src="https://www.google.com/maps?q=Stortorget%20Stockholm&output=embed"
                        title="Karta som visar Stortorget i Stockholm"
                        loading="lazy"
                    />
                </section>
            </div>
        </div>
    )
}
