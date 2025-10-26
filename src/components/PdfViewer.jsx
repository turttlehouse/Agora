import React, { useState } from 'react';
import { Document, Page } from 'react-pdf';

const PdfViewer = ({ pdf }) => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const divRef = React.useRef(null);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const handleNextPage = () => {
    if (pageNumber < numPages) {
      setPageNumber(prevState => prevState + 1);
    }
  };

  const handlePreviousPage = () => {
    if (pageNumber > 1) {
      setPageNumber(prevState => prevState - 1);
    }
  };

  return (
    <div ref={divRef}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
        <button onClick={handlePreviousPage} disabled={pageNumber === 1}>
          Previous
        </button>
        <span style={{ margin: '0 10px' }}>
          {pageNumber} / {numPages}
        </span>
        <button onClick={handleNextPage} disabled={pageNumber === numPages}>
          Next
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Document file={pdf} onLoadSuccess={onDocumentLoadSuccess}>
          <Page pageNumber={pageNumber} width={divRef.current?.clientWidth * 0.95} />
        </Document>
      </div>
    </div>
  );
};

export default PdfViewer;
