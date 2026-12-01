import Header from './components/Header'
import VideoPlayer from './components/VideoPlayer'
import WorkElementForm from './components/WorkElementForm'
import WorkElementTable from './components/WorkElementTable'

import { useVideo } from './hooks/useVideo'
import { useWorkElements } from './hooks/useWorkElements'

import './App.css'

function App() {
  const video = useVideo()
  const elements = useWorkElements()

  function handleVideoSelect(file) {
    if (
      elements.records.length > 0 &&
      !window.confirm(
        'Loading a new video will clear existing records. Continue?'
      )
    ) {
      return
    }

    if (video.loadVideo(file)) {
      elements.clearRecords()
    }
  }

  return (
    <div className="app">
      <Header />

      <main className="container">
        <VideoPlayer
          video={video}
          onSelect={handleVideoSelect}
        />

        <WorkElementForm
          video={video}
          elements={elements}
        />

        <WorkElementTable
          elements={elements}
          fileName={video.fileName}
        />

        <footer>
          React Frontend · Manual Analysis · Local Video Processing
        </footer>
      </main>
    </div>
  )
}

export default App
