// Web framework - handles HTTP requests
import express from 'express';
import Exercise from '../models/Exercise';

// mini Express app, all routes defined prefixed /api/exercise
const router = express.Router();

// Get all exercises
router.get('/', async (req, res) => {
  try {
    const exercises = await Exercise.find().sort({ name: 1 });
    res.json(exercises);
  } catch (error: any) {
    // 500 = Internal Server Error
    res.status(500).json({ message: 'Error fetching exercises', error: error.message });
  }
});

// Create exercise
router.post('/', async (req, res) => {
  try {
    const exercise = new Exercise(req.body);
    const savedExercise = await exercise.save();
    // 201 = Created successfully
    res.status(201).json(savedExercise);
  } catch (error: any) {
    // 400 = Bad Request ie. client's fault
    res.status(400).json({ message: 'Error creating exercise', error: error.message });
  }
});

// Seed default exercises
router.post('/seed', async (req, res) => {
  try {
    // Delete existing exercises first
    await Exercise.deleteMany({});
    
    const exercises = [
      {
        name: 'Bench Press',
        category: 'strength',
        muscleGroup: 'Chest',
        equipment: ['Barbell', 'Bench'],
        description: 'A compound exercise that targets the chest, shoulders, and triceps.',
        difficulty: 'intermediate',
        instructions: [
          'Lie on bench with feet flat on ground',
          'Grip bar slightly wider than shoulder-width',
          'Lower bar to chest',
          'Push bar back up to starting position'
        ]
      },
      {
        name: 'Squat',
        category: 'strength',
        muscleGroup: 'Legs',
        equipment: ['Barbell', 'Squat Rack'],
        description: 'A fundamental compound exercise for lower body strength.',
        difficulty: 'intermediate',
        instructions: [
          'Position bar on upper back',
          'Stand with feet shoulder-width apart',
          'Bend knees and lower body',
          'Keep chest up and back straight',
          'Return to standing position'
        ]
      },
      {
        name: 'Deadlift',
        category: 'strength',
        muscleGroup: 'Back',
        equipment: ['Barbell'],
        description: 'A compound exercise that works the entire posterior chain.',
        difficulty: 'advanced',
        instructions: [
          'Stand with feet hip-width apart',
          'Bend down and grip the bar',
          'Keep back straight and chest up',
          'Lift bar by extending hips and knees',
          'Stand up straight, then lower bar'
        ]
      },
      {
        name: 'Push-ups',
        category: 'strength',
        muscleGroup: 'Chest',
        equipment: ['Bodyweight'],
        description: 'A classic bodyweight exercise for upper body strength.',
        difficulty: 'beginner',
        instructions: [
          'Start in plank position',
          'Lower body until chest nearly touches floor',
          'Push back up to starting position'
        ]
      },
      {
        name: 'Running',
        category: 'cardio',
        muscleGroup: 'Full Body',
        equipment: ['None'],
        description: 'An excellent cardiovascular exercise.',
        difficulty: 'beginner',
        instructions: [
          'Start at a comfortable pace',
          'Maintain steady breathing',
          'Gradually increase speed and distance'
        ]
      }
    ];

    const savedExercises = await Exercise.insertMany(exercises);
    res.status(201).json({
      message: `${savedExercises.length} exercises seeded successfully`,
      exercises: savedExercises
    });
  } catch (error: any) {
    res.status(400).json({ 
      message: 'Error seeding exercises',
      error: error.message 
    });
  }
});

export default router;
