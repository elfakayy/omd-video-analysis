import { validateWorkElement } from '../utils/validateWorkElement.js'
import { useState } from 'react'

export function useWorkElements() {
  const [start, setStart] = useState(null)
  const [end, setEnd] = useState(null)
  const [hand, setHand] = useState('Right Hand')
  const [motion, setMotion] = useState('')
  const [records, setRecords] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  function resetForm() {
    setStart(null)
    setEnd(null)
    setHand('Right Hand')
    setMotion('')
    setEditingId(null)
    setError('')
  }

  function clearRecords() {
    setRecords([])
    resetForm()
  }

  function markTime(type, time) {
    if (time === null) {
      setError('Please load a video first.')
      return
    }

    if (type === 'start') {
      setStart(time)
    } else {
      setEnd(time)
    }

    setError('')
  }

  function addRecord(event, videoDuration) {
    event.preventDefault()

    const validationError = validateWorkElement({
      start,
      end,
      motion,
      videoDuration
    })

    if (validationError) {
      setError(validationError)
      return
    }

    const record = {
      id: editingId ?? `${Date.now()}-${Math.random()}`,
      hand,
      motion: motion.trim(),
      start,
      end,
      duration: end - start
    }

    if (editingId !== null) {
      setRecords(previous =>
        previous.map(item =>
          item.id === editingId ? record : item
        )
      )
    } else {
      setRecords(previous => [...previous, record])
    }

    resetForm()
  }

  function editRecord(record) {
    setEditingId(record.id)
    setHand(record.hand)
    setMotion(record.motion)
    setStart(record.start)
    setEnd(record.end)
    setError('')
  }

  function deleteRecord(id) {
    setRecords(previous =>
      previous.filter(item => item.id !== id)
    )

    if (editingId === id) resetForm()
  }

  const markedDuration =
    start !== null && end !== null && end >= start
      ? ((end - start) / 1000).toFixed(3) + ' s'
      : '—'

  return {
    start,
    end,
    hand,
    motion,
    records,
    editingId,
    error,
    markedDuration,
    setHand,
    setMotion,
    markTime,
    addRecord,
    editRecord,
    deleteRecord,
    resetForm,
    clearRecords
  }
}
