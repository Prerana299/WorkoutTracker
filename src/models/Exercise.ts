import mongoose, { Document, Schema } from 'mongoose';

// exercise in typescript
export interface IExercise extends Document {
  name: string;
  category: 'strength' | 'cardio' | 'flexibility' | 'balance';
  muscleGroup: string;
  equipment: string[];
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string[];
  videoUrl?: string;
}

// schema def ie how is stored in db/ rules
const exerciseSchema = new Schema<IExercise>({
  name: { 
    type: String, 
    required: true, 
    unique: true,
    trim: true 
  },
  category: { 
    type: String, 
    required: true,
    enum: ['strength', 'cardio', 'flexibility', 'balance']
  },
  muscleGroup: { 
    type: String, 
    required: true 
  },
  equipment: [{ 
    type: String 
  }],
  description: { 
    type: String, 
    required: true 
  },
  difficulty: { 
    type: String, 
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  instructions: [{ 
    type: String 
  }],
  // future scope
  // videoUrl: { 
  //   type: String 
  // }
}, {
  timestamps: true
});

export default mongoose.model<IExercise>('Exercise', exerciseSchema);