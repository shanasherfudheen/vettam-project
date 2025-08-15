import React from 'react'

export default function PagesPreview({ pagesHtml }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {pagesHtml.map((page, idx) => (
        <div className="page" key={idx}>
          <div className="header">{`Document title — confidential`}</div>
          <div className="content-area" dangerouslySetInnerHTML={{ __html: page }} />
          <div className="footer">{`Page ${idx + 1}`}</div>
        </div>
      ))}
    </div>
  )
}