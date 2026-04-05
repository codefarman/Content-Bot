import express from 'express';
import { postToInstagram } from '../controller/instagramController.js';

const router = express.Router();
router.post('/post', postToInstagram);

export default router;
