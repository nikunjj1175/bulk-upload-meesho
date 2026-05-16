import fs from 'node:fs';
import path from 'node:path';
import { resolveFromRoot } from './env.js';

const EXCEL_EXT = new Set(['.xlsx', '.xls', '.csv']);

function listExcelFiles(folder) {
  return fs
    .readdirSync(folder)
    .filter((name) => EXCEL_EXT.has(path.extname(name).toLowerCase()))
    .map((name) => {
      const fullPath = path.join(folder, name);
      return { name, fullPath, mtime: fs.statSync(fullPath).mtimeMs };
    });
}

function sortFiles(files) {
  const order = (process.env.UPLOAD_SORT_ORDER || 'name_asc').toLowerCase();

  switch (order) {
    case 'mtime_desc':
    case 'newest':
      return files.sort((a, b) => b.mtime - a.mtime);
    case 'mtime_asc':
    case 'oldest':
      return files.sort((a, b) => a.mtime - b.mtime);
    case 'name_desc':
      return files.sort((a, b) => b.name.localeCompare(a.name, undefined, { numeric: true }));
    case 'name_asc':
    default:
      return files.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  }
}

function getUploadFolder() {
  const folderRel = process.env.UPLOAD_FOLDER || './upload-files';
  const folder = resolveFromRoot(folderRel);

  if (!fs.existsSync(folder)) {
    throw new Error(
      `Upload folder not found: ${folder}. Create it and place your Excel files there.`,
    );
  }

  return folder;
}

/**
 * All Excel files in UPLOAD_FOLDER (sorted).
 * UPLOAD_FILE_NAME set → only that one file (no loop).
 */
export function getAllUploadFiles() {
  const folder = getUploadFolder();
  const preferredName = process.env.UPLOAD_FILE_NAME?.trim();

  if (preferredName) {
    const fullPath = path.join(folder, preferredName);
    if (!fs.existsSync(fullPath)) {
      throw new Error(`UPLOAD_FILE_NAME not found: ${fullPath}`);
    }
    return [{ name: preferredName, fullPath, mtime: fs.statSync(fullPath).mtimeMs }];
  }

  const files = sortFiles(listExcelFiles(folder));

  if (!files.length) {
    throw new Error(
      `No Excel files in ${folder}. Add .xlsx files and run again.`,
    );
  }

  console.log(`[file-picker] Queue (${files.length}): ${files.map((f) => f.name).join(', ')}`);
  return files;
}

/** First file in queue (backward compatible) */
export function getUploadFilePath() {
  return getAllUploadFiles()[0].fullPath;
}

/** Success પછી upload-files માંથી ફાઇલ delete */
export function deleteUploadedFile(fullPath) {
  if (process.env.DELETE_AFTER_SUCCESS === 'false') return;

  if (!fs.existsSync(fullPath)) {
    console.log(`[file-picker] Already removed: ${path.basename(fullPath)}`);
    return;
  }

  fs.unlinkSync(fullPath);
  console.log(`[file-picker] Deleted from upload-files: ${path.basename(fullPath)}`);
}
