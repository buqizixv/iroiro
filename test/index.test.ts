import { describe, expect, it } from 'vitest'
import { getColors } from '../src/index'

describe('getColors', () => {
  it('matches case-insensitively', () => {
    // getColors normalizes case itself — it no longer relies on the CLI lowercasing.
    expect(getColors('BLUE')).toEqual(getColors('blue'))
    expect(getColors('BlUe')).toEqual(getColors('blue'))
    expect(getColors('blue').length).toBeGreaterThan(0)
  })

  it('matches partial / substring names', () => {
    const results = getColors('blue')
    // 'blue' hits every color whose name *contains* the word, not only exact matches.
    expect(results.length).toBeGreaterThan(1)
    for (const c of results)
      expect(c.names.some(n => n.toLocaleLowerCase().includes('blue'))).toBe(true)

    // Substring (not just whole-word) matching: 'pink' also catches names like 'lightpink'.
    const pink = getColors('pink')
    expect(pink.some(c => c.names.some(n => n.includes('pink') && n !== 'pink'))).toBe(true)
  })
})
