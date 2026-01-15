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
    const { pdfs } = req.body;

    if (!pdfs || !Array.isArray(pdfs) || pdfs.length < 2) {
      return res.status(400).json({ error: 'Please provide at least 2 PDF files' });
    }

    // Create merged PDF
    const mergedPdf = await PDFDocument.create();

    for (const pdfData of pdfs) {
      const pdfBytes = Buffer.from(pdfData, 'base64');
      const pdf = await PDFDocument.load(pdfBytes);
      const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      pages.forEach(page => mergedPdf.addPage(page));
    }

    const mergedPdfBytes = await mergedPdf.save();
    const base64Result = Buffer.from(mergedPdfBytes).toString('base64');

    // Increment usage
    if (user) {
      incrementUsage(user.id, 'pdfTools');
    } else {
      incrementAnonymousUsage(ip, 'pdfTools');
    }

    res.status(200).json({
      success: true,
      data: base64Result,
      filename: 'merged.pdf',
      pageCount: mergedPdf.getPageCount(),
    });
  } catch (error) {
    console.error('PDF merge error:', error);
    res.status(500).json({ error: 'Failed to merge PDFs. Please make sure all files are valid PDFs.' });
  }
}
