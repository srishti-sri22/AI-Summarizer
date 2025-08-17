// import React, { useState, useRef } from 'react';
// import { uploadTranscript } from '../services/api';

// const FileUpload = ({ onTranscriptUpload, isLoading, setIsLoading }) => {
//   const [transcript, setTranscript] = useState('');
//   const [dragOver, setDragOver] = useState(false);
//   const [error, setError] = useState('');
//   const fileInputRef = useRef();

//   const handleFileSelect = async (file) => {
//     if (!file) return;

//     setIsLoading(true);
//     setError('');

//     try {
//       const result = await uploadTranscript(file);
//       setTranscript(result.transcript);
//       onTranscriptUpload(result.transcript);
//     } catch (error) {
//       setError('Error uploading file: ' + error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     setDragOver(false);
//     const files = e.dataTransfer.files;
//     if (files.length > 0) {
//       handleFileSelect(files[0]);
//     }
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//     setDragOver(true);
//   };

//   const handleDragLeave = () => {
//     setDragOver(false);
//   };

//   const handleManualInput = () => {
//     if (transcript.trim()) {
//       onTranscriptUpload(transcript);
//     }
//   };

//   return (
//     <div className="step-container">
//       <h2>Upload Meeting Transcript</h2>
      
//       <div
//         className={`upload-area ${dragOver ? 'dragover' : ''}`}
//         onDrop={handleDrop}
//         onDragOver={handleDragOver}
//         onDragLeave={handleDragLeave}
//         onClick={() => fileInputRef.current.click()}
//       >
//         <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
//         <div className="upload-text">
//           <strong>Click to select a file</strong> or drag and drop
//         </div>
//         <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
//           Supports .txt files up to 10MB
//         </div>
//         <input
//           ref={fileInputRef}
//           type="file"
//           accept=".txt"
//           onChange={(e) => handleFileSelect(e.target.files[0])}
//           className="file-input"
//         />
//       </div>

//       <div style={{ margin: '2rem 0', fontSize: '1.1rem', fontWeight: '500' }}>
//         OR
//       </div>

//       <div>
//         <h3>Paste your transcript directly:</h3>
//         <textarea
//           className="transcript-input"
//           value={transcript}
//           onChange={(e) => setTranscript(e.target.value)}
//           placeholder="Paste your meeting transcript here..."
//         />
//         <button
//           className="button"
//           onClick={handleManualInput}
//           disabled={!transcript.trim() || isLoading}
//         >
//           {isLoading ? (
//             <div className="loading">
//               <div className="spinner"></div>
//               Processing...
//             </div>
//           ) : (
//             'Continue with Transcript'
//           )}
//         </button>
//       </div>

//       {error && <div className="error">{error}</div>}
//     </div>
//   );
// };

// export default FileUpload;

import React, { useState, useRef } from 'react';

const FileUpload = ({ onTranscriptUpload, isLoading, setIsLoading }) => {
  const [transcript, setTranscript] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef();

  const uploadTranscript = async (file) => {
    const formData = new FormData();
    formData.append('transcript', file);

    const response = await fetch('/api/upload-transcript', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  };

  const handleFileSelect = async (file) => {
    if (!file) return;

    setIsLoading(true);
    setError('');

    try {
      const result = await uploadTranscript(file);
      setTranscript(result.transcript);
      onTranscriptUpload(result.transcript);
    } catch (error) {
      setError('Error uploading file: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleManualInput = () => {
    if (transcript.trim()) {
      onTranscriptUpload(transcript);
    }
  };

  return (
    <div className="step-container">
      <h2>Upload Meeting Transcript</h2>
      
      <div
        className={`upload-area ${dragOver ? 'dragover' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current.click()}
      >
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
        <div className="upload-text">
          <strong>Click to select a file</strong> or drag and drop
        </div>
        <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>
          Supports .txt files up to 10MB
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".txt"
          onChange={(e) => handleFileSelect(e.target.files[0])}
          className="file-input"
        />
      </div>

      <div style={{ margin: '2rem 0', fontSize: '1.1rem', fontWeight: '500' }}>
        OR
      </div>

      <div>
        <h3>Paste your transcript directly:</h3>
        <textarea
          className="transcript-input"
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Paste your meeting transcript here..."
        />
        <button
          className="button"
          onClick={handleManualInput}
          disabled={!transcript.trim() || isLoading}
        >
          {isLoading ? (
            <div className="loading">
              <div className="spinner"></div>
              Processing...
            </div>
          ) : (
            'Continue with Transcript'
          )}
        </button>
      </div>

      {error && <div className="error">{error}</div>}
    </div>
  );
};

export default FileUpload;