export function cloudinaryTransform(url, {
  width,
  height,
  quality = 'auto',
  format = 'auto',
  crop = 'fill',
  position = 'center',
} = {}) {
  if (!url) return ''

  const dimensions = [
    width ? `w_${width}` : null,
    height ? `h_${height}` : null,
    width || height ? `c_${crop}` : null,
    position ? `g_${position}` : null,
    `q_${quality}`,
    `f_${format}`,
  ].filter(Boolean)

  return url.replace('/image/upload/', `/image/upload/${dimensions.join(',')}/`)
}
