const plain = (text) => String(text ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

const digits = (text) => String(text ?? '').replace(/\D/g, '')

const looksLikePhone = (query) => /^[+\d\s()-]+$/.test(query) && digits(query).length >= 4

/** True when every word of the query appears in one of the values. */
export function matches(query, values) {
  const text = plain(values.join(' '))
  if (plain(query).split(/\s+/).every((word) => text.includes(word))) return true

  // 0919 and +63 919 are the same number, so drop the leading zero
  if (!looksLikePhone(query)) return false
  const number = digits(query).replace(/^0/, '')
  return values.some((value) => digits(value).includes(number))
}
