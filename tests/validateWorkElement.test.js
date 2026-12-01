import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { validateWorkElement } from '../src/utils/validateWorkElement.js'

const valid = {
  start: 1000,
  end: 2500,
  motion: 'Pick part',
  videoDuration: 10000
}

describe('Work element validation', () => {
  it('accepts valid work elements', () => {
    assert.equal(validateWorkElement(valid), '')
  })

  it('rejects missing video', () => {
    assert.ok(validateWorkElement({
      ...valid, videoDuration: 0
    }))
  })

  it('rejects missing start time', () => {
    assert.ok(validateWorkElement({
      ...valid, start: null
    }))
  })

  it('rejects missing end time', () => {
    assert.ok(validateWorkElement({
      ...valid, end: null
    }))
  })

  it('rejects reversed timestamps', () => {
    assert.ok(validateWorkElement({
      ...valid, start: 3000
    }))
  })

  it('rejects zero duration', () => {
    assert.ok(validateWorkElement({
      ...valid, end: 1000
    }))
  })

  it('rejects negative timestamps', () => {
    assert.ok(validateWorkElement({
      ...valid, start: -100
    }))
  })

  it('rejects timestamps outside video', () => {
    assert.ok(validateWorkElement({
      ...valid, end: 15000
    }))
  })

  it('rejects empty motion name', () => {
    assert.ok(validateWorkElement({
      ...valid, motion: ''
    }))
  })

  it('rejects whitespace motion name', () => {
    assert.ok(validateWorkElement({
      ...valid, motion: '   '
    }))
  })

  it('accepts start at zero', () => {
    assert.equal(validateWorkElement({
      ...valid, start: 0
    }), '')
  })

  it('accepts end at video duration', () => {
    assert.equal(validateWorkElement({
      ...valid, end: 10000
    }), '')
  })
})
