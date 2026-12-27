import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

export const DOCS_URL = baseURL.replace(/\/api\/?$/, '/api-docs')

const LABELS = {
  firstName: 'First name',
  lastName: 'Last name',
  email: 'Email',
  mobileNumber: 'Mobile number',
  agentId: 'Agent',
  address: 'Address',
  type: 'Type',
  bedrooms: 'Bedrooms',
  bathrooms: 'Bathrooms',
  rentAmount: 'Monthly rent',
  status: 'Status',
}

/** Turns a failed request into one sentence a person can act on. */
export function explain(error) {
  const data = error.response?.data
  if (Array.isArray(data?.details)) {
    return `${data.details.map((line) => line.replace(/^\w+/, (field) => LABELS[field] ?? field)).join('. ')}.`
  }
  if (data?.error) return data.error
  return "Can't reach the server. Check that it's running, then try again."
}

export default axios.create({ baseURL, timeout: 10000 })
