import PropTypes from 'prop-types'
import { formatTime } from '../utils/formatTime'
import { exportCSV } from '../utils/exportCSV'

export default function WorkElementTable({ elements, fileName }) {
  return (
    <section className="panel">
      <div className="panel-title">
        <h2>03 — Work Elements</h2>
        <span>{elements.records.length} Records</span>
      </div>

      <div className="panel-body">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Hand</th>
                <th>Motion</th>
                <th>Start</th>
                <th>End</th>
                <th>Duration</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {elements.records.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty">
                    No work elements recorded yet.
                  </td>
                </tr>
              ) : (
                elements.records.map(record => (
                  <tr key={record.id}>
                    <td>
                      <span className={
                        record.hand === 'Right Hand'
                          ? 'hand right'
                          : 'hand left'
                      }>
                        {record.hand}
                      </span>
                    </td>

                    <td>{record.motion}</td>
                    <td>{formatTime(record.start)}</td>
                    <td>{formatTime(record.end)}</td>
                    <td>{(record.duration / 1000).toFixed(3)} s</td>

                    <td>
                      <div className="actions">
                        <button
                          className="edit"
                          onClick={() => elements.editRecord(record)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete"
                          onClick={() => elements.deleteRecord(record.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="export-row">
          <button
            disabled={!elements.records.length}
            onClick={() =>
              exportCSV(elements.records, fileName)
            }
          >
            ↓ Export CSV
          </button>
        </div>
      </div>
    </section>
  )
}


WorkElementTable.propTypes = {
  fileName: PropTypes.string.isRequired,
  elements: PropTypes.shape({
    records: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        hand: PropTypes.string.isRequired,
        motion: PropTypes.string.isRequired,
        start: PropTypes.number.isRequired,
        end: PropTypes.number.isRequired,
        duration: PropTypes.number.isRequired
      })
    ).isRequired,
    editRecord: PropTypes.func.isRequired,
    deleteRecord: PropTypes.func.isRequired
  }).isRequired
};
