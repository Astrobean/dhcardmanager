import { Sidebar } from './components/Sidebar'
import { CardCanvas } from './components/CardCanvas'
import { EditorControls } from './components/EditorControls'
import { useState } from 'react'
import type { DaggerheartCard } from './types'
import { exportToPdf, exportToPng } from './lib/pdf-export'

// Mock initial card for dev
const INITIAL_CARD: DaggerheartCard = {
  id: 'temp-1',
  template: 'Class',
  title: 'Warrior',
  body: '<p>You are a mighty warrior.</p>',
  author: 'System',
  credits: 'System',
  image: { src: '', x: 0, y: 0, scale: 1 },
}

function App() {
  const [activeCard, setActiveCard] = useState<DaggerheartCard>(INITIAL_CARD)

  const [isLocked, setIsLocked] = useState(false)

  const handleCardUpdate = (updates: Partial<DaggerheartCard>) => {
    setActiveCard(prev => ({ ...prev, ...updates }))
  }

  const handleImageUpdate = (updates: Partial<DaggerheartCard['image']>) => {
    setActiveCard(prev => ({
      ...prev,
      image: { ...prev.image, ...updates }
    }))
  }

  const handleScaleChange = (scale: number) => {
    handleImageUpdate({ scale })
  }

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-gray-100">
        <header className="h-14 bg-white border-b border-gray-200 flex items-center px-6 justify-between flex-shrink-0 z-20 shadow-sm">
          <div className="text-sm font-medium text-gray-500">
            Current Deck / <span className="text-gray-900 font-bold">{activeCard.title || 'Untitled Card'}</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => exportToPng(activeCard)}
              className="bg-white text-gray-700 border border-gray-300 px-4 py-1.5 rounded-md text-sm font-medium hover:bg-gray-50 transition"
            >
              Export PNG
            </button>
            <button
              onClick={() => exportToPdf([activeCard])}
              className="bg-dh-purple text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-dh-dark-purple transition"
            >
              Export PDF
            </button>
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center overflow-auto p-8">
          <div className="flex items-start gap-4">
            {/* Controls */}
            <div className="sticky top-4">
              <EditorControls
                scale={activeCard.image.scale}
                onScaleChange={handleScaleChange}
                isLocked={isLocked}
                onLockChange={setIsLocked}
              />
            </div>

            {/* Canvas */}
            <div className="shadow-2xl rounded-none overflow-hidden border border-gray-300">
              <CardCanvas
                card={activeCard}
                onUpdate={handleCardUpdate}
                isLocked={isLocked}
              />
            </div>

            {/* Right side panel (optional/future) - could move text inputs here if needed */}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
