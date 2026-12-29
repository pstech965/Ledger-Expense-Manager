export const formatCurrency = (amount, currency = 'INR') => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}

export const formatDate = (dateStr) => {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

export const formatMonth = (month, year) => {
  return new Date(year, month, 1).toLocaleString('default', { month: 'long', year: 'numeric' })
}

export const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
]

export const YEARS = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 2 + i)

export const TYPE_COLORS = {
  income: '#4a7c59',
  expense: '#d45a5a',
  salary: '#c49a2e',
}

export const CHART_COLORS = [
  '#4a7c59','#d45a5a','#c49a2e','#6b7a8d','#8b6b4a','#7c4a7c','#4a7c7c','#7c7c4a'
]
