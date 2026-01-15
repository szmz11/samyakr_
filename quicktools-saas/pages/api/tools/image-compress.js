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
    const { image, quality = 'medium' } = req.body;

    if (!image) {
      return res.status(400).json({ error: 'Please provide an image' });
    }

    const imageBuffer = Buffer.from(image, 'base64');
    const originalSize = imageBuffer.length;

    // Get original metadata
    const metadata = await sharp(imageBuffer).metadata();

    // Quality settings
    const qualityMap = {
      low: 60,
      medium: 75,
      high: 85,
    };
    const compressionQuality = qualityMap[quality] || 75;

    // Compress based on format
    let outputBuffer;
    let outputFormat = metadata.format || 'jpeg';

    const sharpInstance = sharp(imageBuffer);

    if (metadata.format === 'png') {
      outputBuffer = await sharpInstance
        .png({ compressionLevel: 9, palette: true })
        .toBuffer();
      outputFormat = 'png';
    } else if (metadata.format === 'webp') {
      outputBuffer = await sharpInstance
        .webp({ quality: compressionQuality })
        .toBuffer();
      outputFormat = 'webp';
    } else {
      // Default to JPEG compression
      outputBuffer = await sharpInstance
        .jpeg({ quality: compressionQuality, mozjpeg: true })
        .toBuffer();
      outputFormat = 'jpeg';
    }

    const compressedSize = outputBuffer.length;
    const compressionRatio = ((originalSize - compressedSize) / originalSize * 100).toFixed(1);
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
      filename: `compressed.${outputFormat}`,
      originalSize: originalSize,
      compressedSize: compressedSize,
      compressionRatio: compressionRatio,
      format: outputFormat,
      width: metadata.width,
      height: metadata.height,
    });
  } catch (error) {
    console.error('Image compress error:', error);
    res.status(500).json({ error: 'Failed to compress image. Please make sure the file is a valid image.' });
  }
}
