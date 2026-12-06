// Seasonal decorations switch themselves on and off by date.

// Snow: December to February.
export function isWinter(date = new Date()) {
  return [11, 0, 1].includes(date.getMonth())
}

// Christmas and New Year: December 1 to January 7, covering Orthodox Christmas.
export function isFestiveSeason(date = new Date()) {
  const month = date.getMonth()
  return month === 11 || (month === 0 && date.getDate() <= 7)
}
