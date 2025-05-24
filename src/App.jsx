import React, { useState, useCallback, useRef, useEffect } from 'react';
import './styles/app.css';
import { ShieldIcon, SunIcon, MoonIcon, FileIcon, CheckIcon, ErrorIcon, LoadingIcon, FolderIcon, UploadIcon, CloseIcon } from './components/Icons';

function App() {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [theme, setTheme] = useState('light');
  const fileInputRef = useRef(null);

  // Theme handling
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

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
      status: 'ready'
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
          setFiles(prev => prev.map(f => 
            f.path === file.path ? { ...f, status: 'processing' } : f
          ));
          
          const result = await window.electron.processFile(file.path);
          
          setFiles(prev => prev.map(f => 
            f.path === file.path ? { ...f, status: 'success', outputPath: result.outputPath } : f
          ));
        } catch (error) {
          console.error('Error processing file:', error);
          setFiles(prev => prev.map(f => 
            f.path === file.path ? { ...f, status: 'error', error: error.message } : f
          ));
        }
      }
    }
    
    setIsProcessing(false);
  }, [files]);

  const handleRemoveFile = useCallback((filePath) => {
    setFiles(prev => prev.filter(file => file.path !== filePath));
  }, []);

  const handleClearAll = useCallback(() => {
    setFiles([]);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ready':
        return <FileIcon className="icon" />;
      case 'processing':
        return <LoadingIcon className="icon icon-spin" />;
      case 'success':
        return <CheckIcon className="icon" />;
      case 'error':
        return <ErrorIcon className="icon" />;
      default:
        return <FileIcon className="icon" />;
    }
  };

  const getFileNameFromPath = (filepath) => {
    return filepath.split('/').pop();
  };

  const hasReadyFiles = files.some(f => f.status === 'ready');
  const hasProcessedFiles = files.some(f => f.status === 'success' || f.status === 'error');

  return (
    <div className="app">
      <header>
        <h1>
          <ShieldIcon className="icon" />
          <span className="logo-text">
            <span className="logo-primary">Meta</span>
            <span className="logo-secondary">Cleaner</span>
          </span>
        </h1>
        <button className="theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? <MoonIcon className="icon" /> : <SunIcon className="icon" />}
        </button>
      </header>
      
      <main>
        <div className="app-description">
          <p className="description-main">Remove hidden metadata from your files with one click</p>
          <p className="description-sub">Protect your privacy by cleaning EXIF data, author info, and other hidden metadata from images, PDFs, videos, and more.</p>
        </div>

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
          <div className="drop-zone-content">
            <FolderIcon className="icon icon-lg" />
            <p>Drag and drop any file here</p>
            <p className="drop-zone-hint">Supports images, PDFs, videos, and audio files</p>
            <button className="browse-button">
              <UploadIcon className="icon" />
              Browse Files
            </button>
          </div>
        </div>
        
        {files.length > 0 && (
          <div className="file-list">
            <div className="file-list-header">
              <div className="file-list-title">
                <h2>Files</h2>
                <span className="file-count">{files.length} {files.length === 1 ? 'file' : 'files'}</span>
              </div>
              <button 
                className="clear-all-button"
                onClick={handleClearAll}
                title="Remove all files"
              >
                <CloseIcon className="icon" />
                <span>Clear All Files</span>
              </button>
            </div>
            {files.map((file, index) => (
              <div key={index} className="file-item" data-status={file.status}>
                <div className="file-info">
                  <span className="file-name">{file.name}</span>
                  {file.outputPath && (
                    <div className="file-output">
                      <span className="file-output-name">
                        Saved as: {getFileNameFromPath(file.outputPath)}
                      </span>
                    </div>
                  )}
                  {file.error && (
                    <span className="file-error">{file.error}</span>
                  )}
                </div>
                <div className="file-actions">
                  <span className="file-status" title={file.error || ''}>
                    {getStatusIcon(file.status)}
                  </span>
                  <button 
                    className="remove-file-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFile(file.path);
                    }}
                    title="Remove file"
                  >
                    <CloseIcon className="icon" />
                    <span className="remove-text">Remove</span>
                  </button>
                </div>
              </div>
            ))}
            
            {hasReadyFiles && (
              <button 
                className="clean-button"
                onClick={handleClean}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <LoadingIcon className="icon icon-spin" />
                    Cleaning...
                  </>
                ) : (
                  <>
                    <ShieldIcon className="icon" />
                    Clean Metadata
                  </>
                )}
              </button>
            )}

            {hasProcessedFiles && !hasReadyFiles && (
              <button 
                className="clean-button success"
                onClick={handleDropZoneClick}
              >
                <UploadIcon className="icon" />
                Add More Files
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App; 