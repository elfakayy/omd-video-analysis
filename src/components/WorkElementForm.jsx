import PropTypes from 'prop-types'
import { formatTime } from '../utils/formatTime'

export default function WorkElementForm({ video, elements }) {
  return (
    <section className="panel">
      <div className="panel-title">
        <h2>02 — Work Element Entry</h2>
      </div>

      <form
        className="panel-body"
        onSubmit={event =>
          elements.addRecord(event, video.duration)
        }
      >
        <div className="marker-buttons">
          <button
            type="button"
            className="outline"
            disabled={!video.duration}
            onClick={() =>
              elements.markTime('start', video.getCurrentTime())
            }
          >
            Mark Start
          </button>

          <button
            type="button"
            className="outline"
            disabled={!video.duration}
            onClick={() =>
              elements.markTime('end', video.getCurrentTime())
            }
          >
            Mark End
          </button>
        </div>

        <div className="time-grid">
          <div className="time-card">
            <label>Start Time</label>
            <strong>{formatTime(elements.start)}</strong>
          </div>

          <div className="time-card">
            <label>End Time</label>
            <strong>{formatTime(elements.end)}</strong>
          </div>

          <div className="time-card highlight">
            <label>Duration</label>
            <strong>{elements.markedDuration}</strong>
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="hand">Hand</label>

            <select
              id="hand"
              value={elements.hand}
              onChange={event =>
                elements.setHand(event.target.value)
              }
            >
              <option>Right Hand</option>
              <option>Left Hand</option>
            </select>
          </div>

          <div className="field motion-field">
            <label htmlFor="motion">Motion Name</label>

            <input
              id="motion"
              type="text"
              placeholder="e.g. Pick part"
              value={elements.motion}
              onChange={event =>
                elements.setMotion(event.target.value)
              }
            />
          </div>

          <button type="submit" disabled={!video.duration}>
            {elements.editingId !== null
              ? 'Save Changes'
              : '+ Add to List'}
          </button>

          {elements.editingId !== null && (
            <button
              type="button"
              className="outline"
              onClick={elements.resetForm}
            >
              Cancel
            </button>
          )}
        </div>

        {elements.error && (
          <p className="error" role="alert">
            {elements.error}
          </p>
        )}
      </form>
    </section>
  )
}


WorkElementForm.propTypes = {
  video: PropTypes.shape({
    duration: PropTypes.number.isRequired,
    getCurrentTime: PropTypes.func.isRequired
  }).isRequired,
  elements: PropTypes.shape({
    start: PropTypes.number,
    end: PropTypes.number,
    hand: PropTypes.string.isRequired,
    motion: PropTypes.string.isRequired,
    markedDuration: PropTypes.string.isRequired,
    editingId: PropTypes.string,
    error: PropTypes.string.isRequired,
    addRecord: PropTypes.func.isRequired,
    markTime: PropTypes.func.isRequired,
    setHand: PropTypes.func.isRequired,
    setMotion: PropTypes.func.isRequired,
    resetForm: PropTypes.func.isRequired
  }).isRequired
};
