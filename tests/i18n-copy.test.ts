import { describe, expect, it } from 'vitest'
import en from '@/locales/en.json'
import es from '@/locales/es.json'

function describeShape(value: unknown, prefix = '', shape: Record<string, string> = {}) {
  if (Array.isArray(value)) {
    shape[prefix] = `array(${value.length})`
    return shape
  }

  if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      describeShape(child, prefix ? `${prefix}.${key}` : key, shape)
    }
    return shape
  }

  shape[prefix] = typeof value
  return shape
}

function collectStrings(value: unknown, prefix = '', strings: Record<string, string> = {}) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectStrings(item, `${prefix}.${index}`, strings))
    return strings
  }

  if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      collectStrings(child, prefix ? `${prefix}.${key}` : key, strings)
    }
    return strings
  }

  if (typeof value === 'string') {
    strings[prefix] = value
  }
  return strings
}

describe('locale files', () => {
  it('have the same keys and array lengths in Spanish and English', () => {
    expect(describeShape(en)).toEqual(describeShape(es))
  })

  it('leave the same optional fields empty in both languages', () => {
    const esStrings = collectStrings(es)
    const enStrings = collectStrings(en)

    for (const [key, value] of Object.entries(esStrings)) {
      expect(Boolean(value.trim()), `${key} in es`).toBe(Boolean(enStrings[key]?.trim()))
    }
  })

  it('provide a three-line about dialogue in both languages', () => {
    expect(es.about.dialogue).toHaveLength(3)
    expect(en.about.dialogue).toHaveLength(3)
    expect(es.about.dialogue.every((line) => line.trim().length > 0)).toBe(true)
    expect(en.about.dialogue.every((line) => line.trim().length > 0)).toBe(true)
  })
})
