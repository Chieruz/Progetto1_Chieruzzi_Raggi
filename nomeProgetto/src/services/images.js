export function getImageUrl(image, highResolution = false) {
  if (!image) return null
  return highResolution ? image.printUrl || image.url : image.url
}