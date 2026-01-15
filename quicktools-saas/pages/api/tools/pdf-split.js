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
    const { pdf, pages } = req.body;

    if (!pdf) {
      return res.status(400).json({ error: 'Please provide a PDF file' });
    }

    const pdfBytes = Buffer.from(pdf, 'base64');
    const sourcePdf = await PDFDocument.load(pdfBytes);
    const totalPages = sourcePdf.getPageCount();

    // Parse page selection (e.g., "1,3,5-7" or "all")
    let selectedPages = [];
    if (!pages || pages === 'all') {
      selectedPages = Array.from({ length: totalPages }, (_, i) => i);
    } else {
      const parts = pages.split(',');
      for (const part of parts) {
        if (part.includes('-')) {
          const [start, end] = part.split('-').map(n => parseInt(n.trim()) - 1);
          for (let i = start; i <= Math.min(end, totalPages - 1); i++) {
            if (i >= 0) selectedPages.push(i);
          }
        } else {
          const pageNum = parseInt(part.trim()) - 1;
          if (pageNum >= 0 && pageNum < totalPages) {
            selectedPages.push(pageNum);
          }
        }
      }
    }

    if (selectedPages.length === 0) {
      return res.status(400).json({ error: 'No valid pages selected' });
    }

    // Create new PDF with selected pages
    const newPdf = await PDFDocument.create();
    const copiedPages = await newPdf.copyPages(sourcePdf, selectedPages);
    copiedPages.forEach(page => newPdf.addPage(page));

    const newPdfBytes = await newPdf.save();
    const base64Result = Buffer.from(newPdfBytes).toString('base64');

    // Increment usage
    if (user) {
      incrementUsage(user.id, 'pdfTools');
    } else {
      incrementAnonymousUsage(ip, 'pdfTools');
    }

    res.status(200).json({
      success: true,
      data: base64Result,
      filename: 'split.pdf',
      originalPageCount: totalPages,
      extractedPageCount: selectedPages.length,
    });
  } catch (error) {
    console.error('PDF split error:', error);
    res.status(500).json({ error: 'Failed to split PDF. Please make sure the file is a valid PDF.' });
  }
}
