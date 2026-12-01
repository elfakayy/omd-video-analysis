import { useState, useRef, useEffect } from 'react'

export function useVideo() {
  const videoRef = useRef(null)

  const [videoUrl, setVideoUrl] = useState('')
  const [fileName, setFileName] = useState('')
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [videoError, setVideoError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    return () => {
      if (videoUrl) URL.revokeObjectURL(videoUrl)
    }
  }, [videoUrl])

  function loadVideo(file) {
    if (!file) return false

    setVideoError('')

    if (!/\.(mp4|mov|webm|m4v)$/i.test(file.name)) {
      setVideoError('Please select MP4, MOV, WEBM or M4V.')
      return false
    }

    videoRef.current?.pause()

    setVideoUrl(URL.createObjectURL(file))
    setFileName(file.name)
    setCurrentTime(0)
    setDuration(0)
    setPlaying(false)
    setLoading(true)

    return true
  }

  function handleMetadata(event) {
    const video = event.currentTarget

    setDuration(
      Number.isFinite(video.duration)
        ? Math.round(video.duration * 1000)
        : 0
    )

    video.playbackRate = speed
    setLoading(false)
    setVideoError('')
  }

  function handleVideoError(event) {
    const code = event.currentTarget.error?.code

    setLoading(false)
    setPlaying(false)
    setDuration(0)

    if (code === 3 || code === 4) {
      setVideoError(
        'Unsupported video codec. Try MP4 encoded with H.264.'
      )
    } else {
      setVideoError('Video could not be loaded.')
    }
  }

  async function togglePlay() {
    const video = videoRef.current
    if (!video || !duration) return

    if (video.paused) {
      try {
        await video.play()
        setVideoError('')
      } catch {
        setVideoError('Video playback failed.')
      }
    } else {
      video.pause()
    }
  }

  function seekTo(ms) {
    const video = videoRef.current

    if (!video || !Number.isFinite(video.duration)) return

    video.currentTime = Math.max(
      0,
      Math.min(video.duration, ms / 1000)
    )

    setCurrentTime(Math.round(video.currentTime * 1000))
  }

  function seek(seconds) {
    if (!videoRef.current) return

    seekTo(
      (videoRef.current.currentTime + seconds) * 1000
    )
  }

  function changeSpeed(value) {
    const rate = Number(value)
    setSpeed(rate)

    if (videoRef.current) {
      videoRef.current.playbackRate = rate
    }
  }

  function getCurrentTime() {
    if (!videoRef.current || !duration) return null

    return Math.round(
      videoRef.current.currentTime * 1000
    )
  }

  return {
    videoRef,
    videoUrl,
    fileName,
    currentTime,
    duration,
    playing,
    speed,
    videoError,
    loading,
    loadVideo,
    handleMetadata,
    handleVideoError,
    togglePlay,
    seek,
    seekTo,
    changeSpeed,
    getCurrentTime,
    setPlaying,
    setCurrentTime
  }
}
