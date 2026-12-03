import sharp from 'sharp'
import fs from 'node:fs/promises'
import path from 'node:path'

// Mappar för originalbilder och optimerade bilder
const inputDir = 'public/images'
const outputDir = 'public/images/optimized'

async function optimizeImages() {
    // Skapa mappen om den inte finns
    await fs.mkdir(outputDir, { recursive: true })

    const files = await fs.readdir(inputDir, { recursive: true })

    for (const file of files) {
        // Hoppa över redan optimerade bilder
        if (file.startsWith('optimized')) continue

        const sourcePath = path.join(inputDir, file)
        const extension = path.extname(file).toLowerCase()

        // Endast JPG och PNG
        if (!['.jpg', '.jpeg', '.png'].includes(extension)) continue

        // Hoppa över logotypen
        if (file.toLowerCase().includes('logo')) continue

        try {
            const stats = await fs.stat(sourcePath)
            if (!stats.isFile()) continue

            // Spara bilderna som WebP
            const outputPath = path.join(
                outputDir,
                path
                    .relative(inputDir, sourcePath)
                    .replace(/\.(jpg|jpeg|png)$/i, '.webp')
            )

            await fs.mkdir(path.dirname(outputPath), { recursive: true })

            let image = sharp(sourcePath)

            // Anpassa storlek efter bildtyp
            if (file === 'hero.jpg') {
                image = image.resize({
                    width: 2560,
                    height: 1564,
                    fit: 'inside',
                    withoutEnlargement: true
                })
            } else if (file.startsWith('products')) {
                image = image.resize({
                    width: 1920,
                    height: 1200,
                    fit: 'inside',
                    withoutEnlargement: true
                })
            } else {
                image = image.resize({
                    width: 1200,
                    height: 1200,
                    fit: 'inside',
                    withoutEnlargement: true
                })
            }

            // Välj kvalitet beroende på bildtyp
            const quality =
                file === 'hero.jpg' ? 95 : file.startsWith('products') ? 80 : 85

            await image.webp({ quality, effort: 6 }).toFile(outputPath)

            const outputStats = await fs.stat(outputPath)

            // Visa skillnaden i filstorlek
            console.log(
                `${file}: ${(stats.size / 1024 / 1024).toFixed(2)} MB → ${(outputStats.size / 1024 / 1024).toFixed(2)} MB`
            )
        } catch (error) {
            console.error(`Kunde inte optimera ${file}:`, error.message)
        }
    }
}

optimizeImages()
