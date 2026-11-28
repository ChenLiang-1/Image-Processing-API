import { Request, Response } from 'express';
import { promises as fsPromises } from 'fs';
import sharp from 'sharp';
import path from 'path';

export async function resizeImage(req: Request, res: Response): Promise<void> {
  try {
    const { filename, width, height } = req.query;

    if (!filename || typeof filename !== 'string') {
      res.status(400).json({ error: 'Missing filename parameter' });
      return;
    }

    if (!width || !height) {
      res.status(400).json({ error: 'Missing width or height parameters' });
      return;
    }

    const parsedWidth = Number(width);
    const parsedHeight = Number(height);

    if (
      isNaN(parsedWidth) ||
      isNaN(parsedHeight) ||
      parsedWidth <= 0 ||
      parsedHeight <= 0
    ) {
      res.status(400).json({
        error:
          'Invalid width/height values (non-numbers, negative numbers, zero)',
      });
      return;
    }
    const inputFile = `images/full/${filename}.jpg`;
    try {
      const outputFile = `images/thumb/${filename}${parsedWidth}w${parsedHeight}h.jpg`;
      await imageProcessing(inputFile, outputFile, parsedWidth, parsedHeight);
      res.sendFile(path.resolve(outputFile));
      res.status(200);
      return;
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === 'Non-existent image file'
      ) {
        res.status(404).json({ error: 'Non-existent image file' });
        return;
      } else {
        throw error;
      }
    }
  } catch (error) {
    console.log(`error processing image: ${error}`);
    res.status(500).json({ error: `error processing image: ${error}` });
    return;
  }
}

export async function imageProcessing(
  inputFile: string,
  outputFile: string,
  width: number,
  height: number
): Promise<void> {
  try {
    await fsPromises.access(inputFile);
  } catch {
    throw new Error('Non-existent image file');
  }
  try {
    await fsPromises.access(outputFile);
  } catch {
    await sharp(inputFile)
      .resize({ width: width, height: height, fit: 'cover' })
      .toFile(outputFile);
  }
}
