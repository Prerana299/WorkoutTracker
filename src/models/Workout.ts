import mongoose, { Document, Schema } from 'mongoose';

export interface IExerciseSet {
  reps: number;
  weight: number;
  duration?: number;
  notes?: string;
}

export interface IWorkoutExercise {
  exercise: mongoose.Types.ObjectId;
  sets: IExerciseSet[];
  notes?: string;
}

export interface IWorkout extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  date: Date;
  exercises: IWorkoutExercise[];
  duration: number;
  caloriesBurned?: number;
  notes?: string;
  completed: boolean;
}

const exerciseSetSchema = new Schema<IExerciseSet>({
  reps: { type: Number, required: true, min: 1 },
  weight: { type: Number, required: true, min: 0 },
  duration: { type: Number },
  notes: { type: String }
});

const workoutExerciseSchema = new Schema<IWorkoutExercise>({
  exercise: { type: Schema.Types.ObjectId, ref: 'Exercise', required: true },
  sets: [exerciseSetSchema],
  notes: { type: String }
});

const workoutSchema = new Schema<IWorkout>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  date: { type: Date, default: Date.now },
  exercises: [workoutExerciseSchema],
  duration: { type: Number, required: true },
  caloriesBurned: { type: Number },
  notes: { type: String },
  completed: { type: Boolean, default: false }
}, {
  timestamps: true
});

export default mongoose.model<IWorkout>('Workout', workoutSchema);