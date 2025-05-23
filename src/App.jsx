import React, { useState, useCallback, useRef } from 'react';
import './styles/app.css';

function App() {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files).map(file => ({
      name: file.name,
      path: file.path,
      status: 'ready' // ready, processing, success, error
    }));
    
    setFiles(prev => [...prev, ...droppedFiles]);
  }, []);

  const handleFileSelect = useCallback((e) => {
    const selectedFiles = Array.from(e.target.files).map(file => ({
      name: file.name,
      path: file.path,
      status: 'ready'
    }));
    
    setFiles(prev => [...prev, ...selectedFiles]);
    // Reset the input value so the same file can be selected again
    e.target.value = '';
  }, []);

  const handleDropZoneClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleClean = useCallback(async () => {
    setIsProcessing(true);
    
    for (const file of files) {
      if (file.status === 'ready') {
        try {
          // Update status to processing
          setFiles(prev => prev.map(f => 
            f.path === file.path ? { ...f, status: 'processing' } : f
          ));
          
          // Process file through IPC
          const result = await window.electron.processFile(file.path);
          
          // Update status to success with output path
          setFiles(prev => prev.map(f => 
            f.path === file.path ? { ...f, status: 'success', outputPath: result.outputPath } : f
          ));
        } catch (error) {
          console.error('Error processing file:', error);
          // Update status to error
          setFiles(prev => prev.map(f => 
            f.path === file.path ? { ...f, status: 'error', error: error.message } : f
          ));
        }
      }
    }
    
    setIsProcessing(false);
  }, [files]);

  const handleShowInFinder = useCallback((filepath) => {
    window.electron.showInFinder(filepath);
  }, []);

  const getStatusEmoji = (status) => {
    switch (status) {
      case 'ready': return '🟡';
      case 'processing': return '⏳';
      case 'success': return '✅';
      case 'error': return '❌';
      default: return '🟡';
    }
  };

  const getFileNameFromPath = (filepath) => {
    return filepath.split('/').pop();
  };

  return (
    <div className="app">
      <header>
        <h1>MetaCleaner 🔒</h1>
      </header>
      
      <main>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          style={{ display: 'none' }}
          multiple
        />
        
        <div 
          className={`drop-zone ${isDragging ? 'dragging' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleDropZoneClick}
        >
          <p>📁 Drag and drop any file here</p>
          <p className="drop-zone-hint">or click to select files</p>
        </div>
        
        {files.length > 0 && (
          <div className="file-list">
            {files.map((file, index) => (
              <div key={index} className="file-item">
                <div className="file-info">
                  <span className="file-name">{file.name}</span>
                  {file.outputPath && (
                    <div className="file-output">
                      <span className="file-output-name">
                        Saved as: {getFileNameFromPath(file.outputPath)}
                      </span>
                      <button 
                        className="show-in-finder-btn"
                        onClick={() => handleShowInFinder(file.outputPath)}
                      >
                        Show in Finder
                      </button>
                    </div>
                  )}
                  {file.error && (
                    <span className="file-error">{file.error}</span>
                  )}
                </div>
                <span className="file-status" title={file.error || ''}>
                  {getStatusEmoji(file.status)}
                </span>
              </div>
            ))}
            
            <button 
              className="clean-button"
              onClick={handleClean}
              disabled={isProcessing || !files.some(f => f.status === 'ready')}
            >
              {isProcessing ? '🧼 Cleaning...' : '🧼 Clean Metadata'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App; 