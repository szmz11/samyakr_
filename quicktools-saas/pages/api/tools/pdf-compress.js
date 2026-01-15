import { PDFDocument } from 'pdf-lib';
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
    const canUse = canUseTools(user.id, 'pdfTools');
    if (!canUse.allowed) {
      return res.status(429).json({ error: canUse.reason });
    }
  } else {
    const canUse = canAnonymousUse(ip, 'pdfTools');
    if (!canUse.allowed) {
      return res.status(429).json({ error: canUse.reason });
    }
  }

  try {
    const { pdf, quality = 'medium' } = req.body;

    if (!pdf) {
      return res.status(400).json({ error: 'Please provide a PDF file' });
    }

    const pdfBytes = Buffer.from(pdf, 'base64');
    const originalSize = pdfBytes.length;

    // Load and re-save the PDF with compression
    const pdfDoc = await PDFDocument.load(pdfBytes, {
      ignoreEncryption: true,
    });

    // Get compression options based on quality
    const compressionOptions = {
      low: { useObjectStreams: true },
      medium: { useObjectStreams: true },
      high: { useObjectStreams: true },
    };

    // Save with compression
    const compressedPdfBytes = await pdfDoc.save(compressionOptions[quality] || compressionOptions.medium);
    const compressedSize = compressedPdfBytes.length;

    const base64Result = Buffer.from(compressedPdfBytes).toString('base64');

    // Calculate compression ratio
    const compressionRatio = ((originalSize - compressedSize) / originalSize * 100).toFixed(1);

    // Increment usage
    if (user) {
      incrementUsage(user.id, 'pdfTools');
    } else {
      incrementAnonymousUsage(ip, 'pdfTools');
    }

    res.status(200).json({
      success: true,
      data: base64Result,
      filename: 'compressed.pdf',
      originalSize: originalSize,
      compressedSize: compressedSize,
      compressionRatio: compressionRatio,
      pageCount: pdfDoc.getPageCount(),
    });
  } catch (error) {
    console.error('PDF compress error:', error);
    res.status(500).json({ error: 'Failed to compress PDF. Please make sure the file is a valid PDF.' });
  }
}
