import sharp from 'sharp';
import { getUserFromRequest, getClientIp } from '../../../lib/auth';
import {
  canUseTools,
  incrementUsage,
  canAnonymousUse,
  incrementAnonymousUsage,
} from '../../../lib/db';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '50mb',
    },
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Check usage limits
  const user = getUserFromRequest(req);
  const ip = getClientIp(req);

  if (user) {
    const canUse = canUseTools(user.id, 'imageTools');
    if (!canUse.allowed) {
      return res.status(429).json({ error: canUse.reason });
    }
  } else {
    const canUse = canAnonymousUse(ip, 'imageTools');
    if (!canUse.allowed) {
      return res.status(429).json({ error: canUse.reason });
    }
  }

  try {
    const { image, targetFormat = 'png', quality = 90 } = req.body;

    if (!image) {
      return res.status(400).json({ error: 'Please provide an image' });
    }

    const validFormats = ['jpeg', 'jpg', 'png', 'webp', 'gif', 'tiff'];
    const normalizedFormat = targetFormat.toLowerCase();

    if (!validFormats.includes(normalizedFormat)) {
      return res.status(400).json({ error: `Invalid format. Supported: ${validFormats.join(', ')}` });
    }

    const imageBuffer = Buffer.from(image, 'base64');

    // Get original metadata
    const metadata = await sharp(imageBuffer).metadata();

    // Convert to specified format
    let sharpInstance = sharp(imageBuffer);
    let outputFormat = normalizedFormat === 'jpg' ? 'jpeg' : normalizedFormat;

    switch (outputFormat) {
      case 'jpeg':
        sharpInstance = sharpInstance.jpeg({ quality: parseInt(quality) });
        break;
      case 'png':
        sharpInstance = sharpInstance.png({ compressionLevel: 6 });
        break;
      case 'webp':
        sharpInstance = sharpInstance.webp({ quality: parseInt(quality) });
        break;
      case 'gif':
        sharpInstance = sharpInstance.gif();
        break;
      case 'tiff':
        sharpInstance = sharpInstance.tiff({ quality: parseInt(quality) });
        break;
    }

    const outputBuffer = await sharpInstance.toBuffer();
    const base64Result = outputBuffer.toString('base64');

    // Increment usage
    if (user) {
      incrementUsage(user.id, 'imageTools');
    } else {
      incrementAnonymousUsage(ip, 'imageTools');
    }

    res.status(200).json({
      success: true,
      data: base64Result,
      filename: `converted.${outputFormat}`,
      originalFormat: metadata.format,
      newFormat: outputFormat,
      originalSize: imageBuffer.length,
      newSize: outputBuffer.length,
      width: metadata.width,
      height: metadata.height,
    });
  } catch (error) {
    console.error('Image convert error:', error);
    res.status(500).json({ error: 'Failed to convert image. Please make sure the file is a valid image.' });
  }
}
