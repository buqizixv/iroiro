import { describe, expect, it } from 'vitest'
import { getColors } from '../src/index'

describe('getColors', () => {
  it('matches case-insensitively', () => {
    const lower = getColors('pink')
    const upper = getColors('PINK')

    expect(lower.length).toBeGreaterThan(0)
    expect(upper).toEqual(lower)
  })

  it('matches by substring / partial name', () => {
    // 'blue' should hit every color whose names contain that word
    const blues = getColors('blue')
    expect(blues.length).toBeGreaterThan(0)
    expect(blues.every(c => c.names.some(n => n.includes('blue')))).toBe(true)

    // 'light' only ever appears as a substring (e.g. 'lightpink'),
    // so a match here proves partial matching rather than exact matching
    const lights = getColors('light')
    expect(lights.length).toBeGreaterThan(0)
    expect(lights.every(c => c.names.some(n => n.includes('light')))).toBe(true)
  })
})
