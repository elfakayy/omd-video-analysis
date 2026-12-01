export function validateWorkElement({
  start,
  end,
  motion,
  videoDuration
}) {
  if (!Number.isFinite(videoDuration) || videoDuration <= 0) {
    return 'Please load a video first.'
  }

  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    return 'Please mark both start and end times.'
  }

  if (end <= start) {
    return 'End time must be greater than start time.'
  }

  if (start < 0 || end > videoDuration) {
    return 'Selected times are outside the video.'
  }

  if (typeof motion !== 'string' || !motion.trim()) {
    return 'Please enter a motion name.'
  }

  return ''
}
