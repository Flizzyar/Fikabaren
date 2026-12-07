import { readFile, writeFile } from 'node:fs/promises'
import products from '../src/data/products.js'
import { scoreProducts, latestReviews } from '../src/utils/recommendations.js'

const reviews = JSON.parse(
    await readFile(new URL('../src/data/reviews.json', import.meta.url), 'utf8')
)

const homeData = {
    reviewCount: reviews.length,
    favorites: scoreProducts(products, reviews).slice(0, 6),
    latestReviews: latestReviews(reviews, 3)
}

await writeFile(
    new URL('../src/data/home-data.json', import.meta.url),
    JSON.stringify(homeData, null, 2) + '\n'
)

console.log('Startsidedata har skapats!')
