import express from 'express';
import { createAnalytics, getAnalyticsByPost, updateAnalytics } from '../controller/analyticsController.js';

const router = express.Router();

router.post('/', createAnalytics);
router.get('/:postId', getAnalyticsByPost);
router.put('/:postId', updateAnalytics);

export default router;
