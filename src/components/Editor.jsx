import React, { useState, useRef } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import PageBreak from '../extensions/PageBreak'
import Toolbar from './Toolbar'
import PagesPreview from './PagesPreview'
import { paginateElement } from '../utils/paginator'
import { FontFamily } from '../extensions/FontFamily'
import { FontSize } from '../extensions/FontSize'
import Underline from '@tiptap/extension-underline'

export default function Editor() {
  const editor = useEditor({
    extensions: [StarterKit, PageBreak, FontFamily, FontSize, Underline],
    content: `
      <h2>Case Notes</h2>
      <p>Start typing your document here. This prototype paginates the output into A4 pages.</p>
      <p>Insert a page break to force a new page.</p>
    `,
  })

  const [pagesHtml, setPagesHtml] = useState([])
  const editorPreviewRef = useRef(null)

  function handlePaginate() {
    if (!editor) return

    // Create a temporary container and set HTML
    const temp = document.createElement('div')
    temp.innerHTML = editor.getHTML()

    // Remove page-break markers and replace with a visible divider so they are treated as blocks
    temp.querySelectorAll('[data-page-break]').forEach(n => {
      n.innerHTML = ''
      n.classList.add('page-break')
    })

    // compute pixel sizes from mm using 96dpi approximation (1in = 96px; 1in = 25.4mm)
    const pxPerMm = 96 / 25.4
    const pageW = 210 * pxPerMm
    const pageH = 297 * pxPerMm
    const padding = 20 * pxPerMm

    const pages = paginateElement(temp, pageW, pageH, padding)

    const pagesInnerHTML = pages.map(p => p.firstChild ? p.firstChild.innerHTML : '')
    setPagesHtml(pagesInnerHTML)

    // scroll preview into view
    setTimeout(() => {
      if (editorPreviewRef.current) editorPreviewRef.current.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  return (
    <div className="app-shell">
      <div style={{ display: 'flex', gap: 20, justifyContent: 'center' }}>
        <div className="editor-wrapper">
          <Toolbar editor={editor} onPaginate={handlePaginate} />
          <div style={{ background: 'white', padding: 12, borderRadius: 8 }}>
            <EditorContent editor={editor} className="tiptap-editor" />
          </div>
        </div>

        <div ref={editorPreviewRef} className="editor-area" style={{ maxHeight: '80vh', overflow: 'auto' }}>
          {pagesHtml.length === 0 ? (
            <div style={{ alignSelf: 'center', color: '#6b7280' }}>
              <p>Pages preview will appear here after you click <strong>Generate Pages Preview</strong>.</p>
            </div>
          ) : (
            <PagesPreview pagesHtml={pagesHtml} />
          )}
        </div>
      </div>
    </div>
  )
}