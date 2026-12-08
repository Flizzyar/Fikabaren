import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import Icon from '../components/Icon'

export default function Cart() {
    const { items, setQty, remove, total, clear } = useCart()
    const [ordered, setOrdered] = useState(false)

    if (ordered) {
        return (
            <main className="page">
                <h1 className="page-title">Tack för din beställning!</h1>
                <p>Din fika är redo att hämtas i kassan om ca 10 minuter.</p>
                <Link to="/">Till startsidan</Link>
            </main>
        )
    }

    return (
        <div className="page">
            <h1 className="page-title">Varukorg</h1>

            {items.length === 0 ? (
                <p>
                    Varukorgen är tom. <Link to="/meny">Till menyn</Link>
                </p>
            ) : (
                <>
                    <section
                        className="cart"
                        aria-label="Produkter i varukorgen"
                    >
                        {items.map(({ id, qty, product }) => (
                            <article key={id} className="cart-row">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="cart-img"
                                    width="1600"
                                    height="1200"
                                    loading="eager"
                                />

                                <div className="cart-name">{product.name}</div>

                                <div className="qty">
                                    <button
                                        type="button"
                                        className="btn btn-icon"
                                        onClick={() => setQty(id, qty - 1)}
                                        aria-label={`Minska antal ${product.name}`}
                                        disabled={qty <= 1}
                                    >
                                        <Icon name="Minus" size={16} />
                                    </button>

                                    <span aria-label={`Antal: ${qty}`}>
                                        {qty}
                                    </span>

                                    <button
                                        type="button"
                                        className="btn btn-icon"
                                        onClick={() => setQty(id, qty + 1)}
                                        aria-label={`Öka antal ${product.name}`}
                                    >
                                        <Icon name="Plus" size={16} />
                                    </button>
                                </div>

                                <div className="price">
                                    {formatPrice(qty * product.price)}
                                </div>

                                <button
                                    type="button"
                                    className="remove"
                                    onClick={() => remove(id)}
                                    aria-label={`Ta bort ${product.name} från varukorgen`}
                                >
                                    <Icon name="Trash2" size={18} />
                                </button>
                            </article>
                        ))}
                    </section>

                    <div className="cart-total">
                        Totalt:{' '}
                        <span className="price big">{formatPrice(total)}</span>
                    </div>

                    <button
                        type="button"
                        className="btn btn-primary cart-checkout"
                        onClick={() => {
                            clear()
                            setOrdered(true)
                        }}
                    >
                        Beställ för upphämtning
                    </button>
                </>
            )}
        </div>
    )
}
