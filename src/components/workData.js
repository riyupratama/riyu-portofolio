export const sales = [
  { brand: 'Ford', amount: 381000, cost: 328000 },
  { brand: 'BMW', amount: 310000, cost: 268500 },
  { brand: 'Tesla', amount: 290000, cost: 253000 },
  { brand: 'Honda', amount: 248500, cost: 213500 },
  { brand: 'Toyota', amount: 236000, cost: 202000 },
  { brand: 'Chevrolet', amount: 163000, cost: 137500 },
]

export const usd = (amount) => '$' + amount.toLocaleString('en-US')
