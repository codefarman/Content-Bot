import express from 'express';
import * as feedbackController from '../controller/feedbackController.js';

const router = express.Router();

router.post('/', feedbackController.submitFeedback);
router.get('/', feedbackController.getFeedbacks);

export default router;
