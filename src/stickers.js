// Every sticker in the notebook, by name: stickers.react, stickers.docker and so on.
const files = import.meta.glob('./assets/stickers/*.webp', { eager: true, import: 'default' })
export const stickers = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.match(/([\w-]+)\.webp$/)[1], url]))
