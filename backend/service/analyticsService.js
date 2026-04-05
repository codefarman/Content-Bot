import Analytics from '../database/models/analyticsModel.js';

const createAnalytics = async (analyticsData) => {
  return await Analytics.create(analyticsData);
};

const getAnalyticsByPost = async (postId) => {
  return await Analytics.findOne({ postId }).populate('userId postId');
};

const updateAnalytics = async (postId, updates) => {
  return await Analytics.findOneAndUpdate({ postId }, updates, { new: true });
};

export default {
  createAnalytics,
  getAnalyticsByPost,
  updateAnalytics
};
