import Schedule from '../database/models/schedulePostModel.js';

export const createSchedule = async (data) => await Schedule.create(data);
export const getSchedulesByUser = async (userId) => await Schedule.find({ userId }).populate('postId');
export const updateScheduleStatus = async (id, status) => await Schedule.findByIdAndUpdate(id, { status }, { new: true });
