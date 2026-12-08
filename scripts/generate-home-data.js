import { readFile, writeFile, mkdir } from 'node:fs/promises'
import products from '../src/data/products.js'
import { scoreProducts, latestReviews } from '../src/utils/recommendations.js'

const reviews = JSON.parse(
    await readFile(new URL('../src/data/reviews.json', import.meta.url), 'utf8')
)

const reviewsDir = new URL('../src/data/reviews/by-product/', import.meta.url)

await mkdir(reviewsDir, { recursive: true })

for (const product of products) {
    const productReviews = reviews.filter(
        (review) => review.productId === product.id
    )

    await writeFile(
        new URL(`${product.id}.json`, reviewsDir),
        JSON.stringify(productReviews, null, 2) + '\n'
    )
}

const homeData = {
    reviewCount: reviews.length,
    favorites: scoreProducts(products, reviews).slice(0, 6),
    latestReviews: latestReviews(reviews, 3)
}

await writeFile(
    new URL('../src/data/home-data.json', import.meta.url),
    JSON.stringify(homeData, null, 2) + '\n'
)

console.log('Startsidedata och produktrecensioner har skapats!')
