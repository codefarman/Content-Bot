import express from 'express';
import { shareToTwitter } from '../controller/twitterController.js';

const router = express.Router();

router.post('/tweet', shareToTwitter);

export default router;
