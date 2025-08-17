import express from 'express';
const router = express.Router();
import aiService from '../services/aiService.js';
import emailService from '../services/emailService.js'; // Keep this as is

// POST /api/summarize - Generate AI summary
router.post('/summarize', async (req, res) => {
  try {
    const { transcript, prompt } = req.body;

    if (!transcript || !prompt) {
      return res.status(400).json({ 
        error: 'Transcript and prompt are required' 
      });
    }

    const summary = await aiService.summarizeTranscript(transcript, prompt);
    
    res.json({
      success: true,
      summary: summary,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Summarization error:', error);
    res.status(500).json({ 
      error: 'Failed to generate summary' 
    });
  }
});

// POST /api/share - Share summary via email
router.post('/share', async (req, res) => {
  try {
    const { recipients, summary, subject } = req.body;

    if (!recipients || !summary) {
      return res.status(400).json({ 
        error: 'Recipients and summary are required' 
      });
    }

    if (!Array.isArray(recipients)) {
      return res.status(400).json({ 
        error: 'Recipients must be an array of email addresses' 
      });
    }

    await emailService.sendSummary(recipients, summary, subject);
    
    res.json({
      success: true,
      message: 'Summary shared successfully',
      recipients: recipients.length
    });
  } catch (error) {
    console.error('Email sharing error:', error);
    res.status(500).json({ 
      error: 'Failed to share summary via email' 
    });
  }
});

// POST /api/upload - Handle transcript file upload
router.post('/upload', express.json({ limit: '10mb' }), (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ 
        error: 'File content is required' 
      });
    }

    res.json({
      success: true,
      content: content,
      message: 'File uploaded successfully'
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ 
      error: 'Failed to process file upload' 
    });
  }
});

export default router; // Use ES module export
