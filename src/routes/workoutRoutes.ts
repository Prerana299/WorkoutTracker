import express from 'express';
import Workout from '../models/Workout';

const router = express.Router();

// Get all workouts for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const workouts = await Workout.find({ userId: req.params.userId })
      .populate('exercises.exercise')
      .sort({ date: -1 });
    res.json(workouts);
  } catch (error: any) {
    res.status(500).json({ 
      message: 'Error fetching workouts',
      error: error.message 
    });
  }
});

// Create new workout
router.post('/', async (req, res) => {
  try {
    const workout = new Workout(req.body);
    const savedWorkout = await workout.save();
    const populatedWorkout = await Workout.findById(savedWorkout._id)
      .populate('exercises.exercise');
    res.status(201).json(populatedWorkout);
  } catch (error: any) {
    res.status(400).json({ 
      message: 'Error creating workout',
      error: error.message 
    });
  }
});

// Update workout
router.put('/:id', async (req, res) => {
  try {
    const workout = await Workout.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('exercises.exercise');
    
    if (!workout) {
      return res.status(404).json({ message: 'Workout not found' });
    }
    res.json(workout);
  } catch (error: any) {
    res.status(400).json({ 
      message: 'Error updating workout',
      error: error.message 
    });
  }
});

// Delete workout
router.delete('/:id', async (req, res) => {
  try {
    const workout = await Workout.findByIdAndDelete(req.params.id);
    if (!workout) {
      return res.status(404).json({ message: 'Workout not found' });
    }
    res.json({ message: 'Workout deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ 
      message: 'Error deleting workout',
      error: error.message 
    });
  }
});

export default router;