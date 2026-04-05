import analyticsService from '../service/analyticsService.js';

export const createAnalytics = async (req, res) => {
  try {
    const data = await analyticsService.createAnalytics(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getAnalyticsByPost = async (req, res) => {
  try {
    const data = await analyticsService.getAnalyticsByPost(req.params.postId);
    res.status(200).json(data);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const updateAnalytics = async (req, res) => {
  try {
    const data = await analyticsService.updateAnalytics(req.params.postId, req.body);
    res.status(200).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
