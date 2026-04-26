const { generateTasks } = require('../services/aiService');
const Task = require('../models/Task');

// @desc    Suggest tasks using AI
// @route   POST /api/ai/suggest
// @access  Private
const suggestTasks = async (req, res, next) => {
  try {
    const { goal } = req.body;

    if (!goal) {
      res.status(400);
      throw new Error('Please provide a goal');
    }

    // Call AI service to generate tasks
    const suggestedTasks = await generateTasks(goal);

    // Save suggested tasks to database for the user
    const tasksToSave = suggestedTasks.map(task => ({
      ...task,
      user: req.user.id,
      status: 'pending',
    }));

    const createdTasks = await Task.insertMany(tasksToSave);

    res.status(201).json(createdTasks);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  suggestTasks,
};
