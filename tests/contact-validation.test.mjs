import assert from 'node:assert/strict'
import test from 'node:test'
import { isValidPhone, validateContactPayload } from '../lib/contact-validation.ts'

test('phone validation accepts Ethiopian mobile formats and rejects other country codes', () => {
  assert.equal(isValidPhone('+251 911 530 217'), true)
  assert.equal(isValidPhone('0911530217'), true)
  assert.equal(isValidPhone('+1 202 555 0199'), false)
  assert.equal(isValidPhone('091153021'), false)
})

test('newsletter signups require both a valid address and explicit consent', () => {
  const withoutConsent = validateContactPayload({
    intent: 'newsletter',
    email: 'reader@example.com',
  })
  assert.deepEqual(withoutConsent, { valid: false, errors: { consent: true } })

  const invalidAddress = validateContactPayload({
    intent: 'newsletter',
    email: 'invalid',
    consent: true,
  })
  assert.deepEqual(invalidAddress, { valid: false, errors: { email: true } })
})
