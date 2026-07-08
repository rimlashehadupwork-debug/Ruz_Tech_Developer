import { Router } from 'express';
import { sendProjectEmail } from '../services/email';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const result = await sendProjectEmail(req.body);
    res.status(200).json({
      success: true,
      message: 'Project inquiry sent successfully!',
      data: result
    });
  } catch (error: any) {
    console.error('Contact form error:', error);

    if (error.name === 'ZodError') {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: error.errors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to send inquiry. Please try again later.'
    });
  }
});

export default router;