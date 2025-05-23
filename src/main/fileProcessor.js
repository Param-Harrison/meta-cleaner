const { exec } = require('child_process');
const { promisify } = require('util');
const { PDFDocument } = require('pdf-lib');
const { readFile, writeFile, access } = require('fs/promises');
const sharp = require('sharp');
const ffmpeg = require('ffmpeg-static');
const path = require('path');

const execAsync = promisify(exec);

// Helper to get file extension
const getFileExtension = (filename) => path.extname(filename).toLowerCase();

// Helper to create cleaned filename
const getCleanedFilename = (filepath) => {
  const dir = path.dirname(filepath);
  const ext = path.extname(filepath);
  const basename = path.basename(filepath, ext);
  const outputPath = path.join(dir, `${basename}-cleaned${ext}`);
  console.log('Input file:', filepath);
  console.log('Output directory:', dir);
  console.log('Output path:', outputPath);
  return outputPath;
};

// Helper to ensure directory exists and is writable
const ensureDirectoryWritable = async (dir) => {
  try {
    await access(dir, 2); // Check write permission
    return true;
  } catch (error) {
    console.error('Directory not writable:', dir, error);
    return false;
  }
};

// Image processing
const cleanImageMetadata = async (filepath) => {
  try {
    const outputPath = getCleanedFilename(filepath);
    const dir = path.dirname(outputPath);
    
    if (!await ensureDirectoryWritable(dir)) {
      throw new Error(`Cannot write to directory: ${dir}`);
    }
    
    await sharp(filepath)
      .withMetadata(false) // Remove all metadata
      .toFile(outputPath);
    
    console.log('Successfully saved cleaned image to:', outputPath);
    return { success: true, outputPath };
  } catch (error) {
    console.error('Error cleaning image:', error);
    throw new Error(`Failed to clean image metadata: ${error.message}`);
  }
};

// PDF processing
const cleanPdfMetadata = async (filepath) => {
  try {
    const outputPath = getCleanedFilename(filepath);
    const dir = path.dirname(outputPath);
    
    if (!await ensureDirectoryWritable(dir)) {
      throw new Error(`Cannot write to directory: ${dir}`);
    }
    
    const pdfBytes = await readFile(filepath);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    
    // Remove all metadata
    pdfDoc.setTitle('');
    pdfDoc.setAuthor('');
    pdfDoc.setSubject('');
    pdfDoc.setKeywords([]);
    pdfDoc.setProducer('');
    pdfDoc.setCreator('');
    
    const cleanedPdfBytes = await pdfDoc.save();
    await writeFile(outputPath, cleanedPdfBytes);
    
    console.log('Successfully saved cleaned PDF to:', outputPath);
    return { success: true, outputPath };
  } catch (error) {
    console.error('Error cleaning PDF:', error);
    throw new Error(`Failed to clean PDF metadata: ${error.message}`);
  }
};

// Audio processing
const cleanAudioMetadata = async (filepath) => {
  try {
    const outputPath = getCleanedFilename(filepath);
    const dir = path.dirname(outputPath);
    
    if (!await ensureDirectoryWritable(dir)) {
      throw new Error(`Cannot write to directory: ${dir}`);
    }
    
    // Use ffmpeg to strip all metadata
    await execAsync(`${ffmpeg} -i "${filepath}" -map_metadata -1 -c:a copy "${outputPath}"`);
    
    console.log('Successfully saved cleaned audio to:', outputPath);
    return { success: true, outputPath };
  } catch (error) {
    console.error('Error cleaning audio:', error);
    throw new Error(`Failed to clean audio metadata: ${error.message}`);
  }
};

// Video processing
const cleanVideoMetadata = async (filepath) => {
  try {
    const outputPath = getCleanedFilename(filepath);
    const dir = path.dirname(outputPath);
    
    if (!await ensureDirectoryWritable(dir)) {
      throw new Error(`Cannot write to directory: ${dir}`);
    }
    
    // Use ffmpeg to strip all metadata
    await execAsync(`${ffmpeg} -i "${filepath}" -map_metadata -1 -c:v copy -c:a copy "${outputPath}"`);
    
    console.log('Successfully saved cleaned video to:', outputPath);
    return { success: true, outputPath };
  } catch (error) {
    console.error('Error cleaning video:', error);
    throw new Error(`Failed to clean video metadata: ${error.message}`);
  }
};

// Main processing function
const processFile = async (filepath) => {
  const ext = getFileExtension(filepath);
  
  try {
    console.log('Processing file:', filepath);
    console.log('File extension:', ext);
    
    switch (ext) {
      case '.jpg':
      case '.jpeg':
      case '.png':
      case '.webp':
      case '.tiff':
        return await cleanImageMetadata(filepath);
        
      case '.pdf':
        return await cleanPdfMetadata(filepath);
        
      case '.mp3':
      case '.wav':
      case '.flac':
      case '.m4a':
      case '.ogg':
        return await cleanAudioMetadata(filepath);
        
      case '.mp4':
      case '.mov':
      case '.avi':
      case '.mkv':
      case '.webm':
        return await cleanVideoMetadata(filepath);
        
      default:
        throw new Error(`Unsupported file type: ${ext}`);
    }
  } catch (error) {
    console.error('Error in processFile:', error);
    throw new Error(`Failed to process file: ${error.message}`);
  }
};

module.exports = { processFile }; 