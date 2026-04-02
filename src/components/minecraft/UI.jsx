import React from 'react'
import DialogBox from './DialogBox'

export default function UI() {
  return (
    <>
      <div className="mc-crosshair">+</div>
      <div className="mc-hotbar">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className={`mc-slot ${i === 0 ? 'active' : ''}`}></div>
        ))}
      </div>
      <DialogBox />
    </>
  )
}
