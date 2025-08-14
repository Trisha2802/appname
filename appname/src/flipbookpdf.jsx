import React, { useState } from 'react';
import { Document, pdfjs } from 'react-pdf';
import HTMLFlipBook from 'react-pageflip';
import FlipbookPage from './components/bookviewer';

pdfjs.GlobalWorkerOptions.workerSrc =
  `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function FlipbookPDF() {
  const [numPages, setNumPages] = useState(null);

  const onDocumentLoadSuccess = ({ numPages }) => setNumPages(numPages);

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <Document file="/book.pdf" onLoadSuccess={onDocumentLoadSuccess}>
        {numPages && (
          <HTMLFlipBook width={450} height={600} style={{ margin: '0 auto' }}>
            {Array(numPages)
              .fill(0)
              .map((_, idx) => (
                <FlipbookPage key={idx} pageNumber={idx + 1} />
              ))}
          </HTMLFlipBook>
        )}
      </Document>
    </div>
  );
}

export default FlipbookPDF;

