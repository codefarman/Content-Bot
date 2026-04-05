import Feedback from '../database/models/feedbackModel.js';

export const submitFeedback = async (data) => await Feedback.create(data);
export const getAllFeedback = async () => await Feedback.find().populate('userId', 'email');
