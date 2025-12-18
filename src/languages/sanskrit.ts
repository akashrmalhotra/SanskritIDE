import * as monaco from 'monaco-editor'

let isRegistered = false

export function setupSanskritLanguage(monacoInstance?: typeof monaco) {
  const monacoEditor = monacoInstance || monaco
  
  if (isRegistered) return
  isRegistered = true
  
  monacoEditor.languages.register({ id: 'sanskrit' })

  monacoEditor.languages.setMonarchTokensProvider('sanskrit', {
    keywords: [
      'प्रारंभः',
      'समाप्तिः',
      'यदि',
      'तर्हि',
      'अन्यथा',
      'पुनरावृत्तिः',
      'जबतक',
      'चल',
      'लिख',
      'पढ',
      'संख्या',
      'पाठ',
      'सत्य',
      'असत्य',
      'शून्य',
      'फलन',
      'प्रत्यावर्तन',
    ],

    operators: [
      '=',
      '>',
      '<',
      '!',
      '~',
      '?',
      ':',
      '==',
      '<=',
      '>=',
      '!=',
      '&&',
      '||',
      '++',
      '--',
      '+',
      '-',
      '*',
      '/',
      '&',
      '|',
      '^',
      '%',
      '<<',
      '>>',
      '>>>',
      '+=',
      '-=',
      '*=',
      '/=',
      '&=',
      '|=',
      '^=',
      '%=',
      '<<=',
      '>>=',
      '>>>=',
    ],

    symbols: /[=><!~?:&|+\-*\/\^%]+/,

    tokenizer: {
      root: [
        [
          /[\u0900-\u097F]+/,
          {
            cases: {
              '@keywords': 'keyword',
              '@default': 'identifier',
            },
          },
        ],
        [
          /[a-z_$][\w$]*/,
          {
            cases: {
              '@default': 'identifier',
            },
          },
        ],

        [/[ \t\r\n]+/, 'white'],

        [/\/\/.*$/, 'comment'],

        [/"/, { token: 'string.quote', bracket: '@open', next: '@string' }],

        [/'/, { token: 'string.quote', bracket: '@open', next: '@stringSingle' }],

        [/\d*\.\d+([eE][\-+]?\d+)?/, 'number.float'],
        [/0[xX][0-9a-fA-F]+/, 'number.hex'],
        [/\d+/, 'number'],

        [/[;,.]/, 'delimiter'],

        [/[{}()\[\]]/, '@brackets'],

        [
          /@symbols/,
          {
            cases: {
              '@operators': 'operator',
              '@default': '',
            },
          },
        ],
      ],

      string: [
        [/[^\\"]+/, 'string'],
        [/"/, { token: 'string.quote', bracket: '@close', next: '@pop' }],
      ],

      stringSingle: [
        [/[^\\']+/, 'string'],
        [/'/, { token: 'string.quote', bracket: '@close', next: '@pop' }],
      ],

      comment: [
        [/[^/*]+/, 'comment'],
        [/\/\*/, 'comment', '@push'],
        [/\*\//, 'comment', '@pop'],
        [/[/*]/, 'comment'],
      ],
    },
  })

  monacoEditor.languages.setLanguageConfiguration('sanskrit', {
    comments: {
      lineComment: '//',
      blockComment: ['/*', '*/'],
    },
    brackets: [
      ['{', '}'],
      ['[', ']'],
      ['(', ')'],
    ],
    autoClosingPairs: [
      { open: '{', close: '}' },
      { open: '[', close: ']' },
      { open: '(', close: ')' },
      { open: '"', close: '"' },
      { open: "'", close: "'" },
    ],
    surroundingPairs: [
      { open: '{', close: '}' },
      { open: '[', close: ']' },
      { open: '(', close: ')' },
      { open: '"', close: '"' },
      { open: "'", close: "'" },
    ],
  })

  monacoEditor.editor.defineTheme('sanskrit-dark', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword', foreground: 'C586C0', fontStyle: 'bold' },
      { token: 'string', foreground: 'CE9178' },
      { token: 'number', foreground: 'B5CEA8' },
      { token: 'comment', foreground: '6A9955', fontStyle: 'italic' },
      { token: 'identifier', foreground: 'D4D4D4' },
      { token: 'operator', foreground: 'D4D4D4' },
    ],
    colors: {
      'editor.background': '#1e1e1e',
      'editor.foreground': '#d4d4d4',
    },
  })
}

