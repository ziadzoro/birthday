import { useRef, useState } from 'react'

function ProposePage({ onYes }) {
  const containerRef = useRef(null)
  const [noButtonPos, setNoButtonPos] = useState(null)
  const [accepted, setAccepted] = useState(false)

  const playMusic = () => {
    const audio = new Audio("/fouad.mpeg")
    audio.loop = true
    audio.play()
    setAccepted(true)
  }

  const handleYes = () => {
    playMusic()
    onYes()
  }

  const moveNoButton = () => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()

    const maxX = rect.width - 100
    const maxY = rect.height - 50

    const newX = Math.random() * Math.max(0, maxX)
    const newY = Math.random() * Math.max(0, maxY)

    setNoButtonPos({ x: newX, y: newY })
  }

  return (
    <div className="propose-page">
      <h1>Will you marry me?</h1>

      <div ref={containerRef} className="buttons-container">
        <button className="btn-yes" onClick={handleYes}>
          Yes
        </button>

        <button
          className="btn-no"
          style={
            noButtonPos
              ? {
                  position: "absolute",
                  left: noButtonPos.x,
                  top: noButtonPos.y,
                }
              : undefined
          }
          onMouseEnter={moveNoButton}
          onClick={moveNoButton}
        >
          No
        </button>
      </div>
    </div>
  )
}

export default ProposePage