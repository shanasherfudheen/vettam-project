import { useState } from 'react';
import {AiOutlineBold, AiOutlineItalic, AiOutlineUnderline, AiOutlineFileSearch, AiOutlinePrinter} from 'react-icons/ai'
import { MdOutlineHorizontalRule } from "react-icons/md";
import { MdArrowDropDown } from 'react-icons/md';

export default function Toolbar({ editor, onPaginate }) {
  if (!editor) return null

  // const [showFontList, setShowFontList] = useState(false);
  // const [showSizeList, setShowSizeList] = useState(false);
  // const [fontSearch, setFontSearch] = useState("");

  const fonts = [
    'Arial',
    'Georgia',
    'Courier New',
    'Times New Roman',
    'Verdana'
  ]

  const sizes = ['12px', '14px', '16px', '18px', '24px', '32px']

  const handleFontChange = (e) => {
    const selectedFont = e.target.value
    editor.chain().focus().setFontFamily(selectedFont).run()
  }

  const handleSizeChange = (e) => {
    const selectedSize = e.target.value
    editor.chain().focus().setFontSize(selectedSize).run()
  }


  return (
    <div className="toolbar">
      
      <select className="custom-dropdown font-dropdown" onChange={handleFontChange} defaultValue="">
        <option value="" disabled>Select font 🔽</option> 
        {fonts.map(font => (
          <option key={font} value={font} style={{ fontFamily: font }}>
            {font}
          </option>
        ))}
      </select>
      <select className="custom-dropdown size-dropdown" onChange={handleSizeChange} defaultValue="">
        <option value="" disabled>Select size 🔽</option>
        {sizes.map(size => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </select>
      <button onClick={() => editor.chain().focus().toggleBold().run()}  title="Bold">
        <AiOutlineBold size={18} />
      </button>
      <button onClick={() => editor.chain().focus().toggleItalic().run()} title="Italic">
        <AiOutlineItalic size={18} />
      </button>
       <button
        onClick={() => editor.chain().focus().toggleUnderline().run()} title="Underline">
        <AiOutlineUnderline size={18} />
        </button>
      <button onClick={() => editor.chain().focus().setPageBreak().run()} title="Insert Page Break"><MdOutlineHorizontalRule size={20} /></button>
      <button onClick={onPaginate} style={{ marginLeft: 12 }} title="Generate Pages Preview"><AiOutlineFileSearch size={18} /></button>
      <button onClick={() => window.print()} style={{ marginLeft: 12 }} title="Print / Save as PDF"><AiOutlinePrinter size={18} /></button>
    </div>
  )
}