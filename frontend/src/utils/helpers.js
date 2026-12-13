// Helper utilities

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function formatGBP(amount) {
  if (typeof amount === 'number') {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return amount;
}
