import React from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { createTheme } from '@uiw/codemirror-themes';
import { tags as t } from '@lezer/highlight';

// Custom theme based on requirements
const codeCraftTheme = createTheme({
  theme: 'dark',
  settings: {
    background: '#0A174E',
    backgroundImage: '',
    foreground: '#E2E8F0',
    caret: '#00FF88',
    selection: '#1E293B',
    selectionMatch: '#1E293B',
    lineHighlight: '#1E293B',
    gutterBackground: '#0A174E',
    gutterForeground: '#64748B',
  },
  styles: [
    { tag: t.keyword, color: '#00FF88' },
    { tag: t.string, color: '#FBBF24' },
    { tag: t.comment, color: '#64748B' },
    { tag: t.function(t.variableName), color: '#A78BFA' },
    { tag: t.variableName, color: '#E2E8F0' },
    { tag: t.number, color: '#F59E0B' },
    { tag: t.bool, color: '#F59E0B' },
    { tag: t.operator, color: '#6C63FF' },
  ],
});

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  height?: string;
  readOnly?: boolean;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ 
  value, 
  onChange, 
  height = "300px",
  readOnly = false 
}) => {
  return (
    <div className="rounded-md overflow-hidden border border-border">
      <CodeMirror
        value={value}
        height={height}
        theme={codeCraftTheme}
        extensions={[javascript({ jsx: true })]}
        onChange={onChange}
        readOnly={readOnly}
        basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            highlightSpecialChars: true,
            history: true,
            foldGutter: true,
            drawSelection: true,
            dropCursor: true,
            allowMultipleSelections: true,
            indentOnInput: true,
            syntaxHighlighting: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: true,
            rectangularSelection: true,
            crosshairCursor: true,
            highlightActiveLine: true,
            highlightSelectionMatches: true,
            closeBracketsKeymap: true,
            defaultKeymap: true,
            searchKeymap: true,
            historyKeymap: true,
            foldKeymap: true,
            completionKeymap: true,
            lintKeymap: true,
        }}
      />
    </div>
  );
};

export default CodeEditor;
