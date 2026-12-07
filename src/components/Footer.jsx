import { Link } from 'react-router-dom'
import { today, isOpenNow } from '../utils/format'
import Icon from './Icon'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-grid">
                <section aria-labelledby="footer-about">
                    <h2 className="footer-title" id="footer-about">
                        Fikabaren
                    </h2>
                    <p className="muted">
                        Hantverksbageri och kafé sedan 1998. Vi bakar allt från
                        grunden, varje dag.
                    </p>
                </section>

                <section aria-labelledby="footer-hours">
                    <h2 className="footer-title" id="footer-hours">
                        Öppettider
                    </h2>
                    <p className="muted">
                        Mån–fre 07–19
                        <br />
                        Lör–sön 09–17
                    </p>
                    <p className="muted small">
                        {today()}:{' '}
                        {isOpenNow() ? (
                            <span className="open">Öppet nu</span>
                        ) : (
                            <span className="closed">Stängt</span>
                        )}
                    </p>
                </section>

                <section aria-labelledby="footer-location">
                    <h2 className="footer-title" id="footer-location">
                        Hitta hit
                    </h2>
                    <p className="muted">
                        Kanelgatan 12
                        <br />
                        123 45 Bullerby
                    </p>
                    <Link to="/kontakt" className="muted">
                        Läs mer
                    </Link>
                </section>

                <section aria-labelledby="footer-social">
                    <h2 className="footer-title" id="footer-social">
                        Följ oss
                    </h2>
                    <nav className="social" aria-label="Sociala medier">
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Fikabaren på Instagram (öppnas i ny flik)"
                        >
                            <Icon name="Camera" />
                        </a>

                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Fikabaren på Facebook (öppnas i ny flik)"
                        >
                            <Icon name="Users" />
                        </a>

                        <a
                            href="https://x.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Fikabaren på X (öppnas i ny flik)"
                        >
                            <Icon name="AtSign" />
                        </a>
                    </nav>
                </section>
            </div>

            <p className="copyright">
                © {new Date().getFullYear()} Fikabaren AB
            </p>
        </footer>
    )
}
