import * as scheduleService from '../service/scheduleService.js';

export const createSchedule = async (req, res) => {
  try {
    const schedule = await scheduleService.createSchedule(req.body);
    res.status(201).json(schedule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getUserSchedules = async (req, res) => {
  try {
    const schedules = await scheduleService.getSchedulesByUser(req.params.userId);
    res.status(200).json(schedules);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const updated = await scheduleService.updateScheduleStatus(req.params.id, req.body.status);
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
