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
    const { image, width, height, maintainAspectRatio = true, format = 'png' } = req.body;

    if (!image) {
      return res.status(400).json({ error: 'Please provide an image' });
    }

    if (!width && !height) {
      return res.status(400).json({ error: 'Please specify width or height' });
    }

    const imageBuffer = Buffer.from(image, 'base64');

    // Get original metadata
    const metadata = await sharp(imageBuffer).metadata();

    // Calculate dimensions
    let targetWidth = width ? parseInt(width) : null;
    let targetHeight = height ? parseInt(height) : null;

    // Resize the image
    let sharpInstance = sharp(imageBuffer);

    if (maintainAspectRatio) {
      sharpInstance = sharpInstance.resize(targetWidth, targetHeight, {
        fit: 'inside',
        withoutEnlargement: false,
      });
    } else {
      sharpInstance = sharpInstance.resize(targetWidth, targetHeight, {
        fit: 'fill',
      });
    }

    // Convert to specified format
    const outputFormat = format.toLowerCase();
    if (outputFormat === 'jpeg' || outputFormat === 'jpg') {
      sharpInstance = sharpInstance.jpeg({ quality: 90 });
    } else if (outputFormat === 'png') {
      sharpInstance = sharpInstance.png();
    } else if (outputFormat === 'webp') {
      sharpInstance = sharpInstance.webp({ quality: 90 });
    }

    const outputBuffer = await sharpInstance.toBuffer();
    const outputMetadata = await sharp(outputBuffer).metadata();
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
      filename: `resized.${outputFormat}`,
      originalWidth: metadata.width,
      originalHeight: metadata.height,
      newWidth: outputMetadata.width,
      newHeight: outputMetadata.height,
      format: outputFormat,
    });
  } catch (error) {
    console.error('Image resize error:', error);
    res.status(500).json({ error: 'Failed to resize image. Please make sure the file is a valid image.' });
  }
}
