import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import products, { categories } from '../data/products'

export default function Menu() {
    const [query, setQuery] = useState('')
    const [input, setInput] = useState('')
    const [category, setCategory] = useState('alla')
    const [sort, setSort] = useState('popular')

    useEffect(() => {
        const timeout = setTimeout(() => setQuery(input), 250)
        return () => clearTimeout(timeout)
    }, [input])

    const { filtered, grouped } = useMemo(() => {
        let result = products.filter(
            (p) =>
                (category === 'alla' || p.category === category) &&
                (p.name.toLowerCase().includes(query.toLowerCase()) ||
                    p.description.toLowerCase().includes(query.toLowerCase()))
        )

        if (sort === 'price-asc') {
            result = [...result].sort((a, b) => a.price - b.price)
        }

        if (sort === 'price-desc') {
            result = [...result].sort((a, b) => b.price - a.price)
        }

        if (sort === 'popular') {
            result = [...result].sort(
                (a, b) => Number(b.popular) - Number(a.popular)
            )
        }

        const groups = result.reduce((groups, product) => {
            if (!groups[product.category]) {
                groups[product.category] = []
            }
            groups[product.category].push(product)
            return groups
        }, {})

        return { filtered: result, grouped: groups }
    }, [query, category, sort])

    return (
        <div className="page">
            <h1 className="page-title">Vår meny</h1>

            <p className="muted">
                Allt bakas på plats varje morgon. Fråga personalen om
                allergener.
            </p>

            <div className="filters">
                <label className="sr-only" htmlFor="menu-search">
                    Sök bland bakverk och drycker
                </label>
                <input
                    id="menu-search"
                    className="search"
                    type="search"
                    placeholder="Sök bland bakverk och drycker..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />

                <label className="sr-only" htmlFor="menu-sort">
                    Sortera produkter
                </label>
                <select
                    id="menu-sort"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option value="popular">Populärast</option>
                    <option value="price-asc">Pris: lägst först</option>
                    <option value="price-desc">Pris: högst först</option>
                </select>
            </div>

            <div className="chips" aria-label="Filtrera efter kategori">
                {['alla', ...Object.keys(categories)].map((c) => (
                    <button
                        key={c}
                        type="button"
                        className={`chip ${category === c ? 'chip-active' : ''}`}
                        onClick={() => setCategory(c)}
                        aria-pressed={category === c}
                    >
                        {c === 'alla' ? 'Alla' : categories[c]}
                    </button>
                ))}
            </div>

            {filtered.length === 0 && (
                <p role="status">Inga produkter matchade din sökning.</p>
            )}

            {Object.keys(grouped).map((cat) => (
                <section key={cat} className="menu-group">
                    <h2>{categories[cat]}</h2>
                    <div className="grid">
                        {grouped[cat].map((p, index) => (
                            <ProductCard
                                key={p.id}
                                product={p}
                                loading={index < 3 ? 'eager' : 'lazy'}
                            />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    )
}
