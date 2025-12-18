# संस्कृत IDE (Sanskrit IDE)

A modern Integrated Development Environment (IDE) for programming in Sanskrit. This IDE provides syntax highlighting, code editing, and execution capabilities for Sanskrit-based programming languages.

## Features

- 🎨 **Syntax Highlighting**: Custom syntax highlighting for Sanskrit keywords and constructs
- 📝 **Code Editor**: Monaco Editor (powering VS Code) with full editing capabilities
- 📁 **File Explorer**: Navigate and manage your Sanskrit code files
- ▶️ **Code Execution**: Run your Sanskrit programs and see output
- 🌙 **Dark Theme**: Beautiful dark theme optimized for coding

## Sanskrit Language Keywords

- `प्रारंभः` - Start of program
- `समाप्तिः` - End of program
- `लिख()` - Print/output function
- `यदि` - If statement
- `तर्हि` - Then
- `अन्यथा` - Else
- `पुनरावृत्तिः` - Loop
- `संख्या` - Number type
- `पाठ` - String type

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Sample Programs

The IDE comes with several example programs to help you get started:

### 1. Hello World (`01_namaste.sanskrit`)
Basic greeting program:
```sanskrit
प्रारंभः
  लिख("नमस्ते विश्व!")
समाप्तिः
```

### 2. Variables (`02_variables.sanskrit`)
Working with variables:
```sanskrit
प्रारंभः
  नाम = "रामः"
  आयु = 25
  लिख("नाम: " + नाम)
  लिख("आयु: " + आयु)
समाप्तिः
```

### 3. Arithmetic Operations (`03_arithmetic.sanskrit`)
Mathematical operations:
```sanskrit
प्रारंभः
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
समाप्तिः
```

### 4. Multiple Greetings (`04_greetings.sanskrit`)
Multiple print statements:
```sanskrit
प्रारंभः
  लिख("सुप्रभातम्!")
  लिख("शुभ दिन!")
  लिख("आपका स्वागत है संस्कृत IDE में")
समाप्तिः
```

### 5. Calculator Example (`05_calculator.sanskrit`)
Simple calculator:
```sanskrit
प्रारंभः
  संख्या1 = 15
  संख्या2 = 3
  
  लिख("कैलकुलेटर उदाहरण")
  लिख("संख्या 1: " + संख्या1)
  लिख("संख्या 2: " + संख्या2)
  लिख("योग: " + (संख्या1 + संख्या2))
  लिख("गुणन: " + (संख्या1 * संख्या2))
समाप्तिः
```

### 6. String Operations (`06_strings.sanskrit`)
String concatenation:
```sanskrit
प्रारंभः
  प्रथम = "संस्कृत"
  द्वितीय = "भाषा"
  संयोजन = प्रथम + " " + द्वितीय
  
  लिख(प्रथम)
  लिख(द्वितीय)
  लिख(संयोजन)
समाप्तिः
```

## Project Structure

```
sanskrit-ide/
├── src/
│   ├── components/       # React components
│   │   ├── Editor.tsx
│   │   ├── FileExplorer.tsx
│   │   └── OutputPanel.tsx
│   ├── languages/        # Language definitions
│   │   └── sanskrit.ts
│   ├── interpreter/      # Code interpreter
│   │   └── SanskritInterpreter.ts
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## License

MIT License

