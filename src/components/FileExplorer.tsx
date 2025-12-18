import React from 'react'
import { File } from '../App'
import './FileExplorer.css'

interface FileExplorerProps {
  files: File[]
  activeFile: string | null
  onFileSelect: (fileName: string) => void
}

const FileExplorer: React.FC<FileExplorerProps> = ({
  files,
  activeFile,
  onFileSelect,
}) => {
  const renderFile = (file: File, level: number = 0) => {
    const isActive = file.name === activeFile
    const indent = level * 16

    if (file.type === 'folder') {
      return (
        <div key={file.name} style={{ marginLeft: `${indent}px` }}>
          <div className="folder-item">
            <span className="folder-icon">📁</span>
            <span className="folder-name">{file.name}</span>
          </div>
          {file.children?.map(child => renderFile(child, level + 1))}
        </div>
      )
    }

    return (
      <div
        key={file.name}
        className={`file-item ${isActive ? 'active' : ''}`}
        style={{ marginLeft: `${indent}px` }}
        onClick={() => onFileSelect(file.name)}
      >
        <span className="file-icon">📄</span>
        <span className="file-name">{file.name}</span>
      </div>
    )
  }

  return (
    <div className="file-explorer">
      <div className="file-explorer-header">फाइलें (Files)</div>
      <div className="file-tree">
        {files.map(file => renderFile(file))}
      </div>
    </div>
  )
}

export default FileExplorer


