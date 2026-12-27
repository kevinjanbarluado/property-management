const pesos = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 })

export const peso = (amount) => pesos.format(amount)

export const fullName = (agent) => (agent ? `${agent.firstName} ${agent.lastName}` : '')

export const initials = (agent) => (agent.firstName[0] + agent.lastName[0]).toUpperCase()

/** "24 Mabini Street, Makati" becomes its number, street and city. */
export function splitAddress(address) {
  const [first, ...rest] = address.split(',').map((part) => part.trim())
  const [, number = '', street] = first.match(/^(?:no\.?\s*)?(?:(\d+[a-z]?(?:-\d+[a-z]?)?)\s+)?(.*)$/i)
  return { number: number.toUpperCase(), street, city: rest.join(', ') }
}

const count = (amount, word) => `${amount} ${word}${amount === 1 ? '' : 's'}`

export const describeHome = ({ type, bedrooms, bathrooms }) =>
  `${type}, ${count(bedrooms, 'bed')}, ${count(bathrooms, 'bath')}`

export const STATUSES = {
  occupied: { label: 'Occupied', plate: 'bg-enamel' },
  vacant: { label: 'Vacant', plate: 'bg-vacant' },
  maintenance: { label: 'In maintenance', plate: 'bg-repair' },
}
