import React, { useRef } from 'react'
import Editor from '@monaco-editor/react'
import { setupSanskritLanguage } from '../languages/sanskrit'

interface EditorProps {
  value: string
  onChange: (value: string | undefined) => void
  language: string
}

const CodeEditor: React.FC<EditorProps> = ({ value, onChange, language }) => {
  const editorRef = useRef<any>(null)

  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor
    setupSanskritLanguage(monaco)
  }

  return (
    <Editor
      height="100%"
      language={language}
      value={value}
      onChange={onChange}
      onMount={handleEditorDidMount}
      theme="vs-dark"
      options={{
        fontSize: 14,
        minimap: { enabled: true },
        scrollBeyondLastLine: false,
        automaticLayout: true,
        tabSize: 2,
        wordWrap: 'on',
        lineNumbers: 'on',
        renderWhitespace: 'selection',
        cursorStyle: 'line',
        fontFamily: "'Fira Code', 'Courier New', monospace",
      }}
    />
  )
}

export default CodeEditor

