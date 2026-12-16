import { createHash } from 'node:crypto'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { defineNuxtModule } from 'nuxt/kit'
import { pdf } from 'pdf-to-img'

/**
 * Convertit static/menu.pdf (déposé par le restaurant via GitHub) en images
 * au moment du build, pour afficher le menu dans la page /menu.
 * Les PDF intégrés à une page s'affichent mal sur mobile : une seule page sur
 * iOS, téléchargement forcé sur Android.
 */
export default defineNuxtModule({
  meta: { name: 'menu-pdf' },
  async setup(_options, nuxt) {
    const source = join(resolve(nuxt.options.rootDir, nuxt.options.dir.public), 'menu.pdf')
    const outDir = join(nuxt.options.rootDir, 'node_modules/.cache/menu-pages')
    const baseURL = '/menu-pages'

    const buffer = await readFile(source)
    // Le hash change à chaque nouveau menu : pas de vieille version en cache.
    const hash = createHash('sha256').update(buffer).digest('hex').slice(0, 8)

    await rm(outDir, { recursive: true, force: true })
    await mkdir(outDir, { recursive: true })

    const pages: { src: string, width: number, height: number }[] = []
    const document = await pdf(buffer, { scale: 2, format: 'jpg' })
    for await (const image of document) {
      const name = `page-${pages.length + 1}.${hash}.jpg`
      await writeFile(join(outDir, name), image)
      // Dimensions dans le HTML : pas de saut de mise en page au chargement.
      pages.push({ src: `${baseURL}/${name}`, ...jpegSize(image) })
    }

    nuxt.options.nitro.publicAssets ||= []
    nuxt.options.nitro.publicAssets.push({ dir: outDir, baseURL, maxAge: 60 * 60 * 24 * 365 })
    nuxt.options.appConfig.menuPages = pages
  },
})

/** Lit la largeur et la hauteur dans l'en-tête SOF d'un JPEG. */
function jpegSize(jpeg: Buffer): { width: number, height: number } {
  let offset = 2
  while (offset < jpeg.length) {
    const marker = jpeg.readUInt16BE(offset)
    const length = jpeg.readUInt16BE(offset + 2)
    if (marker >= 0xFFC0 && marker <= 0xFFCF && ![0xFFC4, 0xFFC8, 0xFFCC].includes(marker)) {
      return { height: jpeg.readUInt16BE(offset + 5), width: jpeg.readUInt16BE(offset + 7) }
    }
    offset += 2 + length
  }
  throw new Error('menu-pdf : dimensions du JPEG introuvables')
}
