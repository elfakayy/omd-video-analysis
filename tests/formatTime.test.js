import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { formatTime } from '../src/utils/formatTime.js'

describe('Time formatting', () => {

  it('formats zero correctly', () => {
    assert.equal(formatTime(0), '00:00.000')
  })

  it('formats milliseconds correctly', () => {
    assert.equal(formatTime(661), '00:00.661')
  })

  it('formats seconds correctly', () => {
    assert.equal(formatTime(22711), '00:22.711')
  })

  it('formats minutes correctly', () => {
    assert.equal(formatTime(90000), '01:30.000')
  })

  it('formats long video durations', () => {
    assert.equal(formatTime(3600000), '60:00.000')
  })

  it('handles missing timestamps', () => {
    assert.equal(formatTime(null), '--:--.---')
  })

  it('handles invalid timestamps', () => {
    assert.equal(formatTime(NaN), '--:--.---')
  })

  it('handles infinite timestamps', () => {
    assert.equal(formatTime(Infinity), '--:--.---')
  })

})
