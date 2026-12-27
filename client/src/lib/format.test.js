import assert from 'node:assert/strict'
import { test } from 'node:test'
import { describeHome, initials, peso, splitAddress } from './format.js'

test('splits an address into number, street and city', () => {
  assert.deepEqual(splitAddress('24 Mabini Street, Makati'), { number: '24', street: 'Mabini Street', city: 'Makati' })
  assert.deepEqual(splitAddress('51B Rizal Street, Pasig, Metro Manila'), { number: '51B', street: 'Rizal Street', city: 'Pasig, Metro Manila' })
  assert.deepEqual(splitAddress('No. 9 Luna Street'), { number: '9', street: 'Luna Street', city: '' })
})

test('keeps the whole street when there is no house number', () => {
  assert.deepEqual(splitAddress('Rizal Park Residences, Manila'), { number: '', street: 'Rizal Park Residences', city: 'Manila' })
  assert.deepEqual(splitAddress('5th Avenue, Taguig'), { number: '', street: '5th Avenue', city: 'Taguig' })
})

test('formats rent, initials and home details', () => {
  assert.equal(peso(45000), '₱45,000')
  assert.equal(initials({ firstName: 'andrea', lastName: 'Peña' }), 'AP')
  assert.equal(describeHome({ type: 'Condo', bedrooms: 1, bathrooms: 2.5 }), 'Condo, 1 bed, 2.5 baths')
})
