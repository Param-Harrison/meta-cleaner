const { exec } = require('child_process');
const { promisify } = require('util');
const { PDFDocument } = require('pdf-lib');
const { readFile, writeFile, access } = require('fs/promises');
const sharp = require('sharp');
const ffmpeg = require('ffmpeg-static');
const path = require('path');
const { execFile } = require('child_process');
const execFileAsync = promisify(execFile);
const { Document } = require('docx');
const XLSX = require('xlsx');

const execAsync = promisify(exec);

// Check if LibreOffice is installed
const checkLibreOffice = async () => {
  try {
    await execAsync('which soffice');
    return true;
  } catch (error) {
    return false;
  }
};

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

// Audio processing with enhanced format support
const cleanAudioMetadata = async (filepath) => {
  try {
    const outputPath = getCleanedFilename(filepath);
    const dir = path.dirname(outputPath);
    
    if (!await ensureDirectoryWritable(dir)) {
      throw new Error(`Cannot write to directory: ${dir}`);
    }
    
    // Enhanced ffmpeg command for better audio format support
    const ffmpegArgs = [
      '-i', filepath,
      '-map_metadata', '-1',  // Remove all metadata
      '-metadata', 'title=',  // Clear title
      '-metadata', 'artist=', // Clear artist
      '-metadata', 'album=',  // Clear album
      '-metadata', 'date=',   // Clear date
      '-metadata', 'comment=', // Clear comments
      '-metadata', 'genre=',  // Clear genre
      '-metadata', 'copyright=', // Clear copyright
      '-metadata', 'composer=', // Clear composer
      '-metadata', 'publisher=', // Clear publisher
      '-metadata', 'track=',  // Clear track number
      '-metadata', 'disc=',   // Clear disc number
      '-c:a', 'copy',        // Copy audio stream without re-encoding
      outputPath
    ];
    
    await execFileAsync(ffmpeg, ffmpegArgs);
    
    console.log('Successfully saved cleaned audio to:', outputPath);
    return { success: true, outputPath };
  } catch (error) {
    console.error('Error cleaning audio:', error);
    throw new Error(`Failed to clean audio metadata: ${error.message}`);
  }
};

// Video processing with enhanced metadata removal
const cleanVideoMetadata = async (filepath) => {
  try {
    const outputPath = getCleanedFilename(filepath);
    const dir = path.dirname(outputPath);
    
    if (!await ensureDirectoryWritable(dir)) {
      throw new Error(`Cannot write to directory: ${dir}`);
    }
    
    // Enhanced ffmpeg command to handle more video formats and ensure quality
    const ffmpegArgs = [
      '-i', filepath,
      '-map_metadata', '-1',  // Remove all metadata
      '-metadata', 'title=',  // Clear title
      '-metadata', 'artist=', // Clear artist
      '-metadata', 'album=',  // Clear album
      '-metadata', 'date=',   // Clear date
      '-metadata', 'comment=', // Clear comments
      '-metadata', 'copyright=', // Clear copyright
      '-metadata', 'encoder=', // Clear encoder info
      '-metadata', 'language=', // Clear language
      '-metadata', 'handler=', // Clear handler
      '-metadata', 'major_brand=', // Clear major brand
      '-metadata', 'minor_version=', // Clear minor version
      '-metadata', 'compatible_brands=', // Clear compatible brands
      '-c:v', 'copy',        // Copy video stream without re-encoding
      '-c:a', 'copy',        // Copy audio stream without re-encoding
      '-c:s', 'copy',        // Copy subtitle stream without re-encoding
      '-movflags', '+faststart', // Optimize for web playback
      outputPath
    ];
    
    await execFileAsync(ffmpeg, ffmpegArgs);
    
    console.log('Successfully saved cleaned video to:', outputPath);
    return { success: true, outputPath };
  } catch (error) {
    console.error('Error cleaning video:', error);
    throw new Error(`Failed to clean video metadata: ${error.message}`);
  }
};

// Document processing (DOCX, XLSX, etc.)
const cleanDocumentMetadata = async (filepath) => {
  try {
    const outputPath = getCleanedFilename(filepath);
    const dir = path.dirname(outputPath);
    const ext = getFileExtension(filepath);
    
    if (!await ensureDirectoryWritable(dir)) {
      throw new Error(`Cannot write to directory: ${dir}`);
    }

    // Read the file content
    const fileContent = await readFile(filepath);

    switch (ext) {
      case '.docx': {
        // Create a new document
        const doc = new Document({
          sections: [{
            properties: {},
            children: []
          }]
        });

        // For DOCX, we'll use a simpler approach by copying the content
        // without the metadata sections
        const tempDir = path.join(dir, 'temp_clean_' + Date.now());
        await execAsync(`mkdir -p "${tempDir}"`);
        
        try {
          // Extract the DOCX
          await execAsync(`unzip -q "${filepath}" -d "${tempDir}"`);
          
          // Remove metadata files
          await execAsync(`rm -f "${tempDir}/docProps/core.xml" "${tempDir}/docProps/app.xml"`);
          
          // Create new DOCX
          await execAsync(`cd "${tempDir}" && zip -r "${outputPath}" .`);
        } finally {
          // Clean up
          await execAsync(`rm -rf "${tempDir}"`);
        }
        break;
      }

      case '.xlsx': {
        // Read the workbook
        const workbook = XLSX.read(fileContent, { type: 'buffer' });
        
        // Create a new workbook without metadata
        const newWorkbook = XLSX.utils.book_new();
        
        // Copy each sheet
        workbook.SheetNames.forEach(sheetName => {
          const worksheet = workbook.Sheets[sheetName];
          XLSX.utils.book_append_sheet(newWorkbook, worksheet, sheetName);
        });
        
        // Write the new workbook
        const buffer = XLSX.write(newWorkbook, { type: 'buffer', bookType: 'xlsx' });
        await writeFile(outputPath, buffer);
        break;
      }

      case '.pptx': {
        // For PPTX, we'll use a simpler approach by copying the content
        // without the metadata sections
        const tempDir = path.join(dir, 'temp_clean_' + Date.now());
        await execAsync(`mkdir -p "${tempDir}"`);
        
        try {
          // Extract the PPTX
          await execAsync(`unzip -q "${filepath}" -d "${tempDir}"`);
          
          // Remove metadata files
          await execAsync(`rm -f "${tempDir}/docProps/core.xml" "${tempDir}/docProps/app.xml"`);
          
          // Create new PPTX
          await execAsync(`cd "${tempDir}" && zip -r "${outputPath}" .`);
        } finally {
          // Clean up
          await execAsync(`rm -rf "${tempDir}"`);
        }
        break;
      }

      default:
        throw new Error(`Unsupported document format: ${ext}`);
    }

    console.log('Successfully saved cleaned document to:', outputPath);
    return { success: true, outputPath };
  } catch (error) {
    console.error('Error cleaning document:', error);
    throw new Error(`Failed to clean document metadata: ${error.message}`);
  }
};

// Main processing function
const processFile = async (filepath) => {
  const ext = getFileExtension(filepath);
  
  try {
    console.log('Processing file:', filepath);
    console.log('File extension:', ext);
    
    switch (ext) {
      // Image formats
      case '.jpg':
      case '.jpeg':
      case '.png':
      case '.webp':
      case '.tiff':
      case '.tif':
      case '.gif':
      case '.bmp':
      case '.heic':
      case '.heif':
      case '.raw':
      case '.cr2':
      case '.nef':
      case '.arw':
        return await cleanImageMetadata(filepath);
        
      // Audio formats
      case '.mp3':
      case '.wav':
      case '.flac':
      case '.m4a':
      case '.ogg':
      case '.aac':
      case '.wma':
      case '.aiff':
      case '.alac':
      case '.ape':
      case '.wv':
      case '.opus':
        return await cleanAudioMetadata(filepath);
        
      // Video formats
      case '.mp4':
      case '.mov':
      case '.avi':
      case '.mkv':
      case '.webm':
      case '.wmv':
      case '.flv':
      case '.m4v':
      case '.3gp':
      case '.mts':
      case '.m2ts':
      case '.ts':
      case '.vob':
      case '.ogv':
      case '.mxf':
      case '.mpeg':
      case '.mpg':
        return await cleanVideoMetadata(filepath);
        
      case '.pdf':
        return await cleanPdfMetadata(filepath);
        
      case '.docx':
      case '.xlsx':
      case '.pptx':
        return await cleanDocumentMetadata(filepath);
        
      default:
        throw new Error(`Unsupported file type: ${ext}`);
    }
  } catch (error) {
    console.error('Error in processFile:', error);
    throw new Error(`Failed to process file: ${error.message}`);
  }
};

module.exports = { processFile }; 