import { formatTime } from './formatTime.js'

export function escapeCSV(value) {
  let text = String(value)

  if (/^[\s]*[=+\-@]/.test(text) || /^[\t\r\n]/.test(text)) {
    text = "'" + text
  }

  return `"${text.replace(/"/g, '""')}"`
}

export function generateCSV(records) {
  const rows = [
    ['Hand', 'Motion', 'Start', 'End', 'Duration (s)'],
    ...records.map(record => [
      record.hand,
      record.motion,
      formatTime(record.start),
      formatTime(record.end),
      (record.duration / 1000).toFixed(3)
    ])
  ]

  return rows
    .map(row => row.map(escapeCSV).join(','))
    .join('\r\n')
}

export function getCSVFileName(fileName) {
  return `${fileName.replace(/\.[^.]+$/, '') || 'video'}_analysis.csv`
}

export function exportCSV(records, fileName) {
  if (!records.length) return

  const csv = generateCSV(records)

  const blob = new Blob(['\uFEFF', csv], {
    type: 'text/csv;charset=utf-8;'
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = getCSVFileName(fileName)

  document.body.appendChild(link)
  link.click()
  link.remove()

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
