'use client';
import { useEffect, useRef, useState } from 'react';

// Small formatting editor; document.execCommand is deprecated but still supported by all browsers
// and avoids a heavy editor dependency. shortcut: swap for a library if tables/images are needed.
const BUTTONS = [
  ['bold', 'B', 'Bold', { fontWeight: 700 }],
  ['italic', 'I', 'Italic', { fontStyle: 'italic' }],
  ['strikeThrough', 'S', 'Strikethrough', { textDecoration: 'line-through' }],
  ['createLink', '🔗', 'Insert link'],
  ['justifyLeft', '⯇', 'Align left'],
  ['justifyCenter', '≡', 'Align center'],
  ['justifyRight', '⯈', 'Align right'],
  ['insertOrderedList', '1.', 'Numbered list'],
  ['insertUnorderedList', '•', 'Bulleted list'],
  ['removeFormat', 'Tx', 'Clear formatting'],
];

export default function RichTextEditor({ value, onChange, label, id }) {
  const ref = useRef(null);
  const [words, setWords] = useState(0);

  // Only push outside changes (eg: form reset) into the editor, so typing doesn't move the cursor.
  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== value) {
      ref.current.innerHTML = value;
      setWords(ref.current.innerText.trim().split(/\s+/).filter(Boolean).length);
    }
  }, [value]);

  const emit = () => {
    setWords(ref.current.innerText.trim().split(/\s+/).filter(Boolean).length);
    onChange(ref.current.innerHTML);
  };

  const run = (cmd, arg) => {
    ref.current.focus();
    if (cmd === 'createLink') {
      arg = window.prompt('Link address (https://...)');
      if (!arg || !/^https?:\/\//i.test(arg)) return;
    }
    document.execCommand(cmd, false, arg);
    emit();
  };

  const btn = { minWidth: 32, height: 30, border: '1px solid transparent', background: 'none', cursor: 'pointer', borderRadius: 4, fontSize: 14 };
  return (
    <div style={{ border: '1px solid var(--border-light)', borderRadius: 6, background: 'white' }}>
      <div role="toolbar" aria-label={`${label} formatting`} style={{ display: 'flex', flexWrap: 'wrap', gap: 2, padding: 6, borderBottom: '1px solid var(--border-light)' }}>
        <select aria-label="Paragraph style" defaultValue="p" onChange={(e) => run('formatBlock', e.target.value)} style={{ marginRight: 8 }}>
          <option value="p">Paragraph</option>
          <option value="h2">Heading 1</option>
          <option value="h3">Heading 2</option>
          <option value="h4">Heading 3</option>
        </select>
        {BUTTONS.map(([cmd, text, title, style]) => (
          <button key={cmd} type="button" title={title} aria-label={title} style={{ ...btn, ...style }}
            onMouseDown={(e) => e.preventDefault() /* keep the text selection */} onClick={() => run(cmd)}>
            {text}
          </button>
        ))}
      </div>
      <div id={id} ref={ref} role="textbox" aria-multiline="true" aria-label={label} contentEditable suppressContentEditableWarning
        onInput={emit} style={{ minHeight: 220, padding: 12, outline: 'none', fontSize: 14, lineHeight: 1.6 }} />
      <div style={{ textAlign: 'right', fontSize: 12, color: '#6b7280', padding: '4px 10px', borderTop: '1px solid var(--border-light)' }}>
        {words} {words === 1 ? 'word' : 'words'}
      </div>
    </div>
  );
}
