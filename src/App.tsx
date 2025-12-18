import React, { useState } from 'react'
import Editor from './components/Editor'
import FileExplorer from './components/FileExplorer'
import OutputPanel from './components/OutputPanel'
import { SanskritInterpreter } from './interpreter/SanskritInterpreter'
import './App.css'

export interface File {
  name: string
  content: string
  type: 'file' | 'folder'
  children?: File[]
}

const App: React.FC = () => {
  const [files, setFiles] = useState<File[]>([
    {
      name: 'examples',
      type: 'folder',
      children: [
        {
          name: '01_namaste.sanskrit',
          type: 'file',
          content: `प्रारंभः
  लिख("नमस्ते विश्व!")
समाप्तिः`
        },
        {
          name: '02_variables.sanskrit',
          type: 'file',
          content: `प्रारंभः
  नाम = "रामः"
  आयु = 25
  लिख("नाम: " + नाम)
  लिख("आयु: " + आयु)
समाप्तिः`
        },
        {
          name: '03_arithmetic.sanskrit',
          type: 'file',
          content: `प्रारंभः
  अ = 10
  ब = 5
  योग = अ + ब
  अंतर = अ - ब
  गुणन = अ * ब
  भाग = अ / ब
  
  लिख("योग: " + योग)
  लिख("अंतर: " + अंतर)
  लिख("गुणन: " + गुणन)
  लिख("भाग: " + भाग)
समाप्तिः`
        },
        {
          name: '04_greetings.sanskrit',
          type: 'file',
          content: `प्रारंभः
  लिख("सुप्रभातम्!")
  लिख("शुभ दिन!")
  लिख("आपका स्वागत है संस्कृत IDE में")
समाप्तिः`
        },
        {
          name: '05_calculator.sanskrit',
          type: 'file',
          content: `प्रारंभः
  संख्या1 = 15
  संख्या2 = 3
  
  लिख("कैलकुलेटर उदाहरण")
  लिख("संख्या 1: " + संख्या1)
  लिख("संख्या 2: " + संख्या2)
  लिख("योग: " + (संख्या1 + संख्या2))
  लिख("गुणन: " + (संख्या1 * संख्या2))
समाप्तिः`
        },
        {
          name: '06_strings.sanskrit',
          type: 'file',
          content: `प्रारंभः
  प्रथम = "संस्कृत"
  द्वितीय = "भाषा"
  संयोजन = प्रथम + " " + द्वितीय
  
  लिख(प्रथम)
  लिख(द्वितीय)
  लिख(संयोजन)
समाप्तिः`
        }
      ]
    }
  ])
  const [activeFile, setActiveFile] = useState<string | null>('01_namaste.sanskrit')
  const [output, setOutput] = useState<string>('')
  const interpreter = new SanskritInterpreter()

  const getFileContent = (fileName: string): string => {
    const findFile = (fileList: File[]): File | null => {
      for (const file of fileList) {
        if (file.name === fileName) return file
        if (file.children) {
          const found = findFile(file.children)
          if (found) return found
        }
      }
      return null
    }
    const file = findFile(files)
    return file?.content || ''
  }

  const updateFileContent = (fileName: string, content: string) => {
    const updateFile = (fileList: File[]): File[] => {
      return fileList.map(file => {
        if (file.name === fileName) {
          return { ...file, content }
        }
        if (file.children) {
          return { ...file, children: updateFile(file.children) }
        }
        return file
      })
    }
    setFiles(updateFile(files))
  }

  const handleRun = () => {
    if (!activeFile) return
    const code = getFileContent(activeFile)
    try {
      const result = interpreter.execute(code)
      setOutput(result)
    } catch (error: any) {
      setOutput(`त्रुटिः: ${error.message}`)
    }
  }

  const handleFileSelect = (fileName: string) => {
    setActiveFile(fileName)
  }

  const handleCodeChange = (value: string | undefined) => {
    if (activeFile && value !== undefined) {
      updateFileContent(activeFile, value)
    }
  }

  return (
    <div className="app">
      <div className="header">
        <h1>संस्कृत IDE</h1>
        <button onClick={handleRun} className="run-button">
          चालय (Run)
        </button>
      </div>
      <div className="main-container">
        <FileExplorer
          files={files}
          activeFile={activeFile}
          onFileSelect={handleFileSelect}
        />
        <div className="editor-container">
          <Editor
            value={getFileContent(activeFile || '')}
            onChange={handleCodeChange}
            language="sanskrit"
          />
        </div>
        <OutputPanel output={output} />
      </div>
    </div>
  )
}

export default App

