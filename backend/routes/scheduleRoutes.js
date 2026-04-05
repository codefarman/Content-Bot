import express from 'express';
import * as scheduleController from '../controller/scheduleController.js';

const router = express.Router();

router.post('/', scheduleController.createSchedule);
router.get('/:userId', scheduleController.getUserSchedules);
router.patch('/:id/status', scheduleController.updateStatus);

export default router;
