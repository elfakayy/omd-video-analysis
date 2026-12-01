import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import {
  escapeCSV,
  generateCSV,
  getCSVFileName
} from '../src/utils/exportCSV.js'

const record = {
  id: 'test-1',
  hand: 'Right Hand',
  motion: 'Pick part',
  start: 12400,
  end: 13800,
  duration: 1400
}

describe('CSV generation', () => {
  it('generates correct headers', () => {
    assert.equal(
      generateCSV([]),
      '"Hand","Motion","Start","End","Duration (s)"'
    )
  })

  it('exports correct timestamps and duration', () => {
    assert.equal(
      generateCSV([record]).split('\r\n')[1],
      '"Right Hand","Pick part","00:12.400","00:13.800","1.400"'
    )
  })

  it('exports multiple records', () => {
    const csv = generateCSV([
      record,
      {
        ...record,
        id: 'test-2',
        hand: 'Left Hand'
      }
    ])

    assert.equal(csv.split('\r\n').length, 3)
    assert.ok(csv.includes('"Left Hand"'))
  })

  it('handles commas inside motion names', () => {
    assert.equal(
      escapeCSV('Pick, hold'),
      '"Pick, hold"'
    )
  })

  it('escapes double quotes', () => {
    assert.equal(
      escapeCSV('Pick "part"'),
      '"Pick ""part"""'
    )
  })

  it('preserves Turkish characters', () => {
    assert.equal(
      escapeCSV('Parçayı al'),
      '"Parçayı al"'
    )
  })

  it('neutralizes common formula prefixes', () => {
    for (const value of ['=1+1', '+1', '-1', '@SUM(A1)']) {
      assert.equal(escapeCSV(value), `" '${value}"`.replace('" ', '"'))
    }
  })

  it('handles leading spaces before formulas', () => {
    assert.equal(
      escapeCSV('  =1+1'),
      '"\'  =1+1"'
    )
  })

  it('handles leading tab characters', () => {
    assert.equal(
      escapeCSV('\ttext'),
      '"\'\ttext"'
    )
  })

  it('creates correct MP4 export filename', () => {
    assert.equal(
      getCSVFileName('assembly.mp4'),
      'assembly_analysis.csv'
    )
  })

  it('creates correct MOV export filename', () => {
    assert.equal(
      getCSVFileName('assembly.mov'),
      'assembly_analysis.csv'
    )
  })

  it('preserves filenames with multiple dots', () => {
    assert.equal(
      getCSVFileName('assembly.v2.mp4'),
      'assembly.v2_analysis.csv'
    )
  })
})
