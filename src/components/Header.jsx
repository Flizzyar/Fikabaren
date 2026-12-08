import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Icon from './Icon'

export default function Header() {
    const [open, setOpen] = useState(false)
    const { count } = useCart()

    return (
        <header className="header">
            <div className="header-inner">
                <Link
                    to="/"
                    className="logo"
                    aria-label="Fikabaren – gå till startsidan"
                    onClick={() => setOpen(false)}
                >
                    <img
                        src="/images/logo.png"
                        alt="Fikabaren"
                        width="1600"
                        height="480"
                        loading="eager"
                    />
                </Link>

                <nav
                    id="main-navigation"
                    className={`nav ${open ? 'nav-open' : ''}`}
                    aria-label="Huvudmeny"
                >
                    <NavLink to="/" end onClick={() => setOpen(false)}>
                        Hem
                    </NavLink>
                    <NavLink to="/meny" onClick={() => setOpen(false)}>
                        Meny
                    </NavLink>
                    <NavLink to="/om-oss" onClick={() => setOpen(false)}>
                        Om oss
                    </NavLink>
                    <NavLink to="/kontakt" onClick={() => setOpen(false)}>
                        Kontakt
                    </NavLink>
                </nav>

                <div className="header-actions">
                    <Link
                        to="/varukorg"
                        className="cart-link"
                        aria-label={`Varukorg, ${count} produkter`}
                    >
                        <Icon name="ShoppingBag" size={22} />
                        {count > 0 && (
                            <span className="cart-count" aria-hidden="true">
                                {count}
                            </span>
                        )}
                    </Link>

                    <button
                        type="button"
                        className="menu-toggle"
                        aria-label={open ? 'Stäng menyn' : 'Öppna menyn'}
                        aria-expanded={open}
                        aria-controls="main-navigation"
                        onClick={() => setOpen((prev) => !prev)}
                    >
                        <Icon
                            name={open ? 'X' : 'Menu'}
                            size={24}
                            aria-hidden="true"
                        />
                    </button>
                </div>
            </div>
        </header>
    )
}
