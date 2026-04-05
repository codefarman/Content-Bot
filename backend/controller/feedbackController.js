import * as feedbackService from '../service/feedbackService.js';

export const submitFeedback = async (req, res) => {
  try {
    const feedback = await feedbackService.submitFeedback(req.body);
    res.status(201).json(feedback);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getFeedbacks = async (req, res) => {
  try {
    const feedbacks = await feedbackService.getAllFeedback();
    res.status(200).json(feedbacks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
