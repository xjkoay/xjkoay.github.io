import React, { useEffect, useState } from 'react'
import { useStore } from '../../hooks/useStore'
import { PORTFOLIO_DATA } from '../../data/portfolioData'

export default function DialogBox() {
  const { activeDialog, closeDialog } = useStore()

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'e' || e.key === 'E') {
        if (activeDialog) closeDialog()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeDialog, closeDialog])

  if (!activeDialog) return null

  const data = PORTFOLIO_DATA.find((item) => item.id === activeDialog)
  if (!data) return null

  return (
    <div className="mc-dialog-overlay">
      <div className="mc-book">
        <button className="mc-close" onClick={closeDialog}>×</button>
        <h1 className="mc-title">{data.icon} {data.title}</h1>
        <h3 className="mc-subtitle">{data.subtitle}</h3>
        <p className="mc-desc">{data.description}</p>
        <div className="mc-tags">
          {data.tags.map((t, idx) => (
            <span key={idx} className="mc-tag">{t.text}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
