import React from 'react'
import './OutputPanel.css'

interface OutputPanelProps {
  output: string
}

const OutputPanel: React.FC<OutputPanelProps> = ({ output }) => {
  return (
    <div className="output-panel">
      <div className="output-header">आउटपुट (Output)</div>
      <div className="output-content">
        <pre>{output || 'आउटपुट यहाँ दिखाई देगा...'}</pre>
      </div>
    </div>
  )
}

export default OutputPanel


