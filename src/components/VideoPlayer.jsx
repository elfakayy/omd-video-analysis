import PropTypes from 'prop-types'
import { useRef } from 'react'
import { formatTime } from '../utils/formatTime'

export default function VideoPlayer({ video, onSelect }) {
  const fileRef = useRef(null)

  return (
    <section className="panel">
      <div className="panel-title">
        <h2>01 — Video Player</h2>
      </div>

      <div className="panel-body">
        <div className="file-row">
          <input
            ref={fileRef}
            type="file"
            accept=".mp4,.mov,.webm,.m4v,video/mp4,video/quicktime,video/webm"
            hidden
            onChange={event => {
              const file = event.target.files[0]
              event.target.value = ''
              if (file) onSelect(file)
            }}
          />

          <button onClick={() => fileRef.current.click()}>
            Select Video
          </button>

          <span className="filename">
            {video.fileName || 'No video selected'}
          </span>
        </div>

        {video.videoError && (
          <p className="error" role="alert"
             style={{ marginBottom: '16px' }}>
            {video.videoError}
          </p>
        )}

        {video.loading && (
          <p className="filename">Loading video...</p>
        )}

        <div className="video-area">
          {video.videoUrl ? (
            <video
              key={video.videoUrl}
              ref={video.videoRef}
              src={video.videoUrl}
              preload="metadata"
              playsInline
              onLoadedMetadata={video.handleMetadata}
              onTimeUpdate={event =>
                video.setCurrentTime(
                  Math.round(event.currentTarget.currentTime * 1000)
                )
              }
              onPlay={() => video.setPlaying(true)}
              onPause={() => video.setPlaying(false)}
              onEnded={() => video.setPlaying(false)}
              onError={video.handleVideoError}
            />
          ) : (
            <div className="placeholder">
              <div className="play-symbol">▷</div>
              <h3>No video loaded</h3>
              <p>Select an MP4, MOV, WEBM or M4V file to begin analysis.</p>
            </div>
          )}
        </div>

        <input
          className="timeline"
          type="range"
          aria-label="Video timeline"
          min="0"
          max={video.duration || 1}
          value={Math.min(video.currentTime, video.duration || 1)}
          disabled={!video.duration}
          onChange={event =>
            video.seekTo(Number(event.target.value))
          }
        />

        <div className="controls">
          <div className="control-buttons">
            <button disabled={!video.duration}
                    onClick={() => video.seek(-5)}>
              −5 s
            </button>

            <button disabled={!video.duration}
                    onClick={video.togglePlay}>
              {video.playing ? 'Ⅱ Pause' : '▶ Play'}
            </button>

            <button disabled={!video.duration}
                    onClick={() => video.seek(5)}>
              +5 s
            </button>
          </div>

          <span className="time-display">
            {formatTime(video.currentTime)}
            {' / '}
            {formatTime(video.duration)}
          </span>

          <select
            aria-label="Playback speed"
            value={video.speed}
            onChange={event =>
              video.changeSpeed(event.target.value)
            }
          >
            <option value="0.5">0.5x</option>
            <option value="1">1x</option>
            <option value="2">2x</option>
          </select>
        </div>
      </div>
    </section>
  )
}


VideoPlayer.propTypes = {
  video: PropTypes.shape({
    fileName: PropTypes.string.isRequired,
    videoUrl: PropTypes.string.isRequired,
    videoError: PropTypes.string.isRequired,
    loading: PropTypes.bool.isRequired,
    playing: PropTypes.bool.isRequired,
    duration: PropTypes.number.isRequired,
    currentTime: PropTypes.number.isRequired,
    speed: PropTypes.number.isRequired,
    videoRef: PropTypes.shape({
      current: PropTypes.any
    }).isRequired,
    handleMetadata: PropTypes.func.isRequired,
    handleVideoError: PropTypes.func.isRequired,
    setCurrentTime: PropTypes.func.isRequired,
    setPlaying: PropTypes.func.isRequired,
    seekTo: PropTypes.func.isRequired,
    seek: PropTypes.func.isRequired,
    togglePlay: PropTypes.func.isRequired,
    changeSpeed: PropTypes.func.isRequired
  }).isRequired,
  onSelect: PropTypes.func.isRequired
};
