import assert from 'node:assert/strict'
import { test } from 'node:test'
import { matches } from './search.js'

const andrea = ['Andrea Peña', 'andrea.pena@example.com', '+63 919 555 0103']
const home = ['24 Mabini Street, Makati', 'House', 'vacant', 'Maria Santos']

test('an empty search matches everything', () => {
  assert.ok(matches('   ', home))
})

test('ignores case and accents', () => {
  assert.ok(matches('PENA', andrea))
  assert.ok(matches('peña', ['Andrea Pena']))
})

test('every word has to match, in any order or field', () => {
  assert.ok(matches('vacant makati', home))
  assert.ok(!matches('vacant cebu', home))
})

test('finds a phone number however it is typed', () => {
  for (const typed of ['+63 919 555 0103', '0919 555 0103', '09195550103', '5550103', '(0919) 555-0103']) {
    assert.ok(matches(typed, andrea), typed)
  }
  assert.ok(!matches('0917 555 0103', andrea))
})

test('a short number is not treated as a phone number', () => {
  assert.ok(matches('24', home))
  assert.ok(!matches('639', andrea))
})

test('copes with missing values', () => {
  assert.ok(!matches('maria', [undefined, null, '']))
})
