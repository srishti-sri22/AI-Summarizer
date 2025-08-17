// import React, { useState } from 'react';
// import './App.css';
// import FileUpload from './components/FileUpload';
// import SummaryEditor from './components/SummaryEditor';
// import EmailShare from './components/EmailShare';

// function App() {
//   const [transcript, setTranscript] = useState('');
//   const [summary, setSummary] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [step, setStep] = useState(1);

//   const handleTranscriptUpload = (transcriptText) => {
//     setTranscript(transcriptText);
//     setStep(2);
//   };

//   const handleSummaryGenerated = (generatedSummary) => {
//     setSummary(generatedSummary);
//     setStep(3);
//   };

//   const handleSummaryEdit = (editedSummary) => {
//     setSummary(editedSummary);
//   };

//   const resetApp = () => {
//     setTranscript('');
//     setSummary('');
//     setStep(1);
//   };

//   return (
//     <div className="App">
//       <header className="App-header">
//         <h1>🤖 AI Meeting Notes Summarizer</h1>
//         <p>Upload your meeting transcript, get AI-powered summaries, and share with your team</p>
//       </header>

//       <main className="App-main">
//         <div className="progress-bar">
//           <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Upload</div>
//           <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Summarize</div>
//           <div className={`step ${step >= 3 ? 'active' : ''}`}>3. Share</div>
//         </div>

//         {step === 1 && (
//           <FileUpload 
//             onTranscriptUpload={handleTranscriptUpload}
//             isLoading={isLoading}
//             setIsLoading={setIsLoading}
//           />
//         )}

//         {step === 2 && (
//           <div className="step-container">
//             <button onClick={() => setStep(1)} className="back-button">← Back</button>
//             <SummaryEditor
//               transcript={transcript}
//               onSummaryGenerated={handleSummaryGenerated}
//               isLoading={isLoading}
//               setIsLoading={setIsLoading}
//             />
//           </div>
//         )}

//         {step === 3 && (
//           <div className="step-container">
//             <button onClick={() => setStep(2)} className="back-button">← Back</button>
//             <div className="summary-section">
//               <h3>Generated Summary</h3>
//               <textarea
//                 value={summary}
//                 onChange={(e) => handleSummaryEdit(e.target.value)}
//                 className="summary-textarea"
//                 placeholder="Your summary will appear here..."
//               />
//             </div>
//             <EmailShare 
//               summary={summary}
//               isLoading={isLoading}
//               setIsLoading={setIsLoading}
//             />
//             <button onClick={resetApp} className="reset-button">Start New Summary</button>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

// export default App;

import React, { useState } from 'react';
import './App.css';
import FileUpload from './components/FileUpload';
import SummaryEditor from './components/SummaryEditor';
import EmailShare from './components/EmailShare';

function App() {
  const [transcript, setTranscript] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [backendConnected, setBackendConnected] = useState(false);

  // Test backend connection
  const testBackendConnection = async () => {
    try {
      const response = await fetch('/api/health');
      if (response.ok) {
        setBackendConnected(true);
        return true;
      }
    } catch (error) {
      console.log('Backend not connected:', error);
      setBackendConnected(false);
      return false;
    }
    return false;
  };

  // Test connection on component mount
  React.useEffect(() => {
    testBackendConnection();
  }, []);

  const handleTranscriptUpload = (transcriptText) => {
    setTranscript(transcriptText);
    setStep(2);
  };

  const handleSummaryGenerated = (generatedSummary) => {
    setSummary(generatedSummary);
    setStep(3);
  };

  const handleSummaryEdit = (editedSummary) => {
    setSummary(editedSummary);
  };

  const resetApp = () => {
    setTranscript('');
    setSummary('');
    setStep(1);
  };

  // Show connection status if backend is not connected
  if (!backendConnected) {
    return (
      <div className="App">
        <header className="App-header">
          <h1>🤖 AI Meeting Notes Summarizer</h1>
          <div className="connection-status">
            <h2>⚠️ Backend Connection Issue</h2>
            <p>Make sure your backend server is running on port 5000</p>
            <button onClick={testBackendConnection} className="button">
              Test Connection
            </button>
            <div style={{ marginTop: '2rem', textAlign: 'left', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '10px' }}>
              <h3>Quick Setup:</h3>
              <p>1. Open a new terminal</p>
              <p>2. Navigate to backend folder</p>
              <p>3. Run: <code>npm start</code></p>
              <p>4. Backend should show "Server running on port 5000"</p>
            </div>
          </div>
        </header>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>🤖 AI Meeting Notes Summarizer</h1>
        <p>Upload your meeting transcript, get AI-powered summaries, and share with your team</p>
        <div className="connection-indicator">✅ Backend Connected</div>
      </header>

      <main className="App-main">
        <div className="progress-bar">
          <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Upload</div>
          <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Summarize</div>
          <div className={`step ${step >= 3 ? 'active' : ''}`}>3. Share</div>
        </div>

        {step === 1 && (
          <FileUpload 
            onTranscriptUpload={handleTranscriptUpload}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
          />
        )}

        {step === 2 && (
          <div className="step-container">
            <button onClick={() => setStep(1)} className="back-button">← Back</button>
            <SummaryEditor
              transcript={transcript}
              onSummaryGenerated={handleSummaryGenerated}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            />
          </div>
        )}

        {step === 3 && (
          <div className="step-container">
            <button onClick={() => setStep(2)} className="back-button">← Back</button>
            <div className="summary-section">
              <h3>Generated Summary</h3>
              <textarea
                value={summary}
                onChange={(e) => handleSummaryEdit(e.target.value)}
                className="summary-textarea"
                placeholder="Your summary will appear here..."
              />
            </div>
            <EmailShare 
              summary={summary}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            />
            <button onClick={resetApp} className="reset-button">Start New Summary</button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;