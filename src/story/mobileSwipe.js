export function getSwipeDirection(startX, startY, endX, endY, threshold = 48) {
  const deltaX = endX - startX
  const deltaY = endY - startY

  if (Math.abs(deltaX) < threshold || Math.abs(deltaX) <= Math.abs(deltaY)) return 0
  return deltaX < 0 ? -1 : 1
}
