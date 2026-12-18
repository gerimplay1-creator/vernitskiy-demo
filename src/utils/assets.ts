const base = import.meta.env.BASE_URL

export function withBase(path: string): string {
  if (/^https?:\/\//i.test(path) || path.startsWith(base)) return path
  return `${base}${path.replace(/^\//, '')}`
}

export function withBaseSrcSet(srcSet: string): string {
  return srcSet
    .split(',')
    .map((part) => {
      const [url, ...descriptors] = part.trim().split(/\s+/)
      return [withBase(url), ...descriptors].join(' ')
    })
    .join(', ')
}
