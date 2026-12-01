const NBSP = " ";

export function formatPrice(grosze: number, options: { from?: boolean } = {}): string {
  const zloty = Math.round(grosze / 100);
  const digits = String(zloty).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return `${options.from ? `od${NBSP}` : ""}${digits}${NBSP}zł`;
}
