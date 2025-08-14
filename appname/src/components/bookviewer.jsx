import React, { useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import { Document, Page, pdfjs } from "react-pdf";
import screenfull from "screenfull";
import "../styles/Book.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

// Use the CDN worker to avoid bundler issues
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function BookViewer() {
  const [numPages, setNumPages] = useState(null);
  const [error, setError] = useState(null);
  const [pdfLoaded, setPdfLoaded] = useState(false);
  const [bookSize, setBookSize] = useState({ width: 700, height: 900 });
  const bookRef = useRef(null);
  const flipRef = useRef(null);

  // Responsiveness
  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      if (w < 420) setBookSize({ width: 280, height: 380 });
      else if (w < 768) setBookSize({ width: 360, height: 480 });
      else if (w < 1024) setBookSize({ width: 520, height: 700 });
      else setBookSize({ width: 700, height: 900 });
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setPdfLoaded(true);
  };

  const onDocumentLoadError = (err) => {
    console.error(err);
    setError("Failed to load PDF. Make sure public/book.pdf exists and is a valid PDF.");
  };

  const toggleFullScreen = () => {
    if (screenfull.isEnabled && bookRef.current) {
      screenfull.toggle(bookRef.current);
    }
  };

  const downloadPDF = () => {
    const a = document.createElement("a");
    a.href = "/book.pdf";
    a.download = "MyBook.pdf";
    a.click();
  };

  const prevPage = () => {
    try { flipRef.current?.pageFlip()?.flipPrev(); } catch {}
  };
  const nextPage = () => {
    try { flipRef.current?.pageFlip()?.flipNext(); } catch {}
  };

  return (
    <div className="book-wrapper">
      <div className="controls">
        <button onClick={prevPage} aria-label="Previous page">⟵ Prev</button>
        <button onClick={toggleFullScreen} aria-label="Toggle fullscreen">📖 Full Screen</button>
        <button onClick={downloadPDF} aria-label="Download PDF">⬇ Download</button>
        <button onClick={nextPage} aria-label="Next page">Next ⟶</button>
      </div>

      {error && <div className="error">{error}</div>}
      {!pdfLoaded && !error && <div className="loading">Loading PDF…</div>}

      <div className="book-container" ref={bookRef}>
        <Document
          file="/book.pdf"
          onLoadSuccess={onDocumentLoadSuccess}
          onLoadError={onDocumentLoadError}
          loading=""
        >
          {/* Show the first page plainly while loading for debug */}
          {!pdfLoaded && (
            <div className="plain-page">
              <Page pageNumber={1} width={bookSize.width} />
            </div>
          )}

          {pdfLoaded && (
            <HTMLFlipBook
              ref={flipRef}
              className="flipbook"
              width={bookSize.width}
              height={bookSize.height}
              size="fixed"
              minWidth={280}
              maxWidth={1000}
              minHeight={360}
              maxHeight={1200}
              showCover={true}
              mobileScrollSupport={true}
              usePortrait={false}
            >
              {Array.from(new Array(numPages), (el, index) => (
                <div className="page" key={`p_${index + 1}`}>
                  <Page pageNumber={index + 1} width={bookSize.width} />
                </div>
              ))}
            </HTMLFlipBook>
          )}
        </Document>
      </div>
    </div>
  );
}




