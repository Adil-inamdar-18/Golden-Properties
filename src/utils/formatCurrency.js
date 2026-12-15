export function formatCurrency(value) {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(value % 10000000 === 0 ? 0 : 2)} Crore`
  if (value >= 100000) return `₹${(value / 100000).toFixed(value % 100000 === 0 ? 0 : 2)} Lakh`
  return `₹${value.toLocaleString('en-IN')}`
}
