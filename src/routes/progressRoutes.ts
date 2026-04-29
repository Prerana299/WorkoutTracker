import express from 'express';
import Workout from '../models/Workout';

const router = express.Router();

// Get user progress stats
// /api/progress/stats/64abc123...
router.get('/stats/:userId', async (req, res) => {
  try {
    const userId = req.params.userId;
    
    const workouts = await Workout.find({ 
      userId,
      completed: true 
    }).sort({ date: -1 });

    const totalWorkouts = workouts.length;
    const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
    const totalCalories = workouts.reduce((sum, w) => sum + (w.caloriesBurned || 0), 0);
    
    const recentWorkouts = workouts.slice(0, 5);

    res.json({
      stats: {
        totalWorkouts,
        totalDuration,
        totalCalories,
        averageDuration: totalWorkouts > 0 ? Math.round(totalDuration / totalWorkouts) : 0,
        averageCalories: totalWorkouts > 0 ? Math.round(totalCalories / totalWorkouts) : 0
      },
      recentWorkouts
    });
  } catch (error: any) {
    res.status(500).json({ 
      message: 'Error fetching progress',
      error: error.message 
    });
  }
});

export default router;