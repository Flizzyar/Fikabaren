import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import products from '../data/products'

const CartContext = createContext(null)

export function CartProvider({ children }) {
    const [items, setItems] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('fikabaren-cart')) || []
        } catch {
            return []
        }
    })

    useEffect(() => {
        localStorage.setItem('fikabaren-cart', JSON.stringify(items))
    }, [items])

    const add = (id) => {
        setItems((prev) => {
            const existing = prev.find((item) => item.id === id)
            if (existing)
                return prev.map((item) =>
                    item.id === id ? { ...item, qty: item.qty + 1 } : item
                )
            return [...prev, { id, qty: 1 }]
        })
    }

    const remove = (id) =>
        setItems((prev) => prev.filter((item) => item.id !== id))

    const setQty = (id, qty) =>
        setItems((prev) =>
            prev.flatMap((item) => {
                if (item.id !== id) return [item]
                return qty > 0 ? [{ ...item, qty }] : []
            })
        )

    const clear = () => setItems([])

    const detailed = useMemo(() => {
        return items
            .map((item) => ({
                ...item,
                product: products.find((product) => product.id === item.id)
            }))
            .filter((item) => item.product)
    }, [items])

    const count = useMemo(
        () => items.reduce((sum, item) => sum + item.qty, 0),
        [items]
    )

    const total = useMemo(
        () =>
            detailed.reduce(
                (sum, item) => sum + item.qty * item.product.price,
                0
            ),
        [detailed]
    )

    return (
        <CartContext.Provider
            value={{
                items: detailed,
                add,
                remove,
                setQty,
                clear,
                count,
                total
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => useContext(CartContext)
