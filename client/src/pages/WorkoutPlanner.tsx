import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface WorkoutPlannerProps {
  token: string;
  userId: string;
}

const templates = [
  { name: 'Upper Body Power', duration: 45, exercises: ['Bench Press', 'Push-ups'] },
  { name: 'Leg Day', duration: 50, exercises: ['Squat', 'Deadlift'] },
  { name: 'Full Body', duration: 50, exercises: ['Bench Press', 'Squat', 'Deadlift'] },
  { name: 'Cardio Blast', duration: 30, exercises: ['Running', 'Push-ups'] },
  { name: 'Back & Chest', duration: 45, exercises: ['Bench Press', 'Deadlift', 'Push-ups'] }
];

const WorkoutPlanner: React.FC<WorkoutPlannerProps> = ({ token, userId }) => {
  const [workoutName, setWorkoutName] = useState('');
  const [duration, setDuration] = useState(45);
  const [exercises, setExercises] = useState<any[]>([]);
  const [selectedExercises, setSelectedExercises] = useState<any[]>([]);
  const [message, setMessage] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<number | null>(null);

  useEffect(() => { fetchExercises(); }, []);

  const fetchExercises = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/exercises');
      setExercises(response.data);
    } catch (error) {
      console.error('Error fetching exercises:', error);
    }
  };

  const applyTemplate = (template: any, index: number) => {
    setSelectedTemplate(index);
    setWorkoutName(template.name);
    setDuration(template.duration);
    const templateExercises = template.exercises.map((name: string) => {
      const found = exercises.find((ex: any) => ex.name === name);
      return { exercise: found?._id || exercises[0]?._id || '', sets: [{ reps: 10, weight: 0 }] };
    });
    setSelectedExercises(templateExercises);
    setMessage('Template applied!');
    setTimeout(() => setMessage(''), 2000);
  };

  const addExercise = () => {
    setSelectedExercises([...selectedExercises, { exercise: exercises[0]?._id || '', sets: [{ reps: 10, weight: 0 }] }]);
  };

  const removeExercise = (index: number) => {
    setSelectedExercises(selectedExercises.filter((_, i) => i !== index));
  };

  const saveWorkout = async () => {
    if (!workoutName || selectedExercises.length === 0) {
      setMessage('Please add a workout name and at least one exercise');
      setTimeout(() => setMessage(''), 3000);
      return;
    }
    try {
      await axios.post('http://localhost:8080/api/workouts', { userId, name: workoutName, exercises: selectedExercises, duration, date: new Date() });
      setMessage('Workout saved successfully!');
      setWorkoutName(''); setSelectedExercises([]); setDuration(45); setSelectedTemplate(null);
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error saving workout');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '12px 14px', borderRadius: '8px',
    border: '1px solid #333', background: '#1a1a1a', color: '#fff',
    fontSize: '14px', outline: 'none', boxSizing: 'border-box'
  };

  return (
    <div>
      <h1 style={{ color: '#fff', fontSize: '28px', fontWeight: '700', marginBottom: '5px' }}>
        Workout Planner
      </h1>
      <p style={{ color: '#666', margin: '0 0 30px 0', fontSize: '14px' }}>
        Plan and schedule your workouts
      </p>
      
      {message && (
        <div style={{ 
          background: message.includes('Error') ? 'rgba(255,68,68,0.08)' : 'rgba(67,233,123,0.08)',
          color: message.includes('Error') ? '#ff4444' : '#43e97b',
          padding: '12px 16px', borderRadius: '8px', marginBottom: '20px',
          fontSize: '14px', border: `1px solid ${message.includes('Error') ? 'rgba(255,68,68,0.2)' : 'rgba(67,233,123,0.2)'}`
        }}>
          {message}
        </div>
      )}

      <div style={{ background: '#111', padding: '20px', borderRadius: '12px', marginBottom: '20px', border: '1px solid #222' }}>
        <h3 style={{ color: '#fff', marginBottom: '5px', fontSize: '15px', fontWeight: '600' }}>
          Quick Templates
        </h3>
        <p style={{ color: '#666', marginBottom: '15px', fontSize: '13px' }}>
          Select a template to quickly fill your workout
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {templates.map((template, index) => (
            <button key={index} onClick={() => applyTemplate(template, index)} style={{
              padding: '10px 18px',
              background: selectedTemplate === index ? '#ff6b35' : '#1a1a1a',
              color: selectedTemplate === index ? '#000' : '#999',
              border: selectedTemplate === index ? '1px solid #ff6b35' : '1px solid #333',
              borderRadius: '8px',
              cursor: 'pointer', fontSize: '13px', fontWeight: selectedTemplate === index ? '600' : '400',
              transition: 'all 0.2s ease'
            }}>
              {template.name} ({template.duration} min)
            </button>
          ))}
        </div>
      </div>

      <div style={{ background: '#111', padding: '25px', borderRadius: '12px', border: '1px solid #222' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px', marginBottom: '20px' }}>
          <div>
            <label style={{ color: '#888', display: 'block', marginBottom: '6px', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Workout Name
            </label>
            <input type="text" placeholder="e.g., Upper Body Power" value={workoutName} onChange={(e) => setWorkoutName(e.target.value)} style={inputStyle} />
          </div>
          <div>
            <label style={{ color: '#888', display: 'block', marginBottom: '6px', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Duration (minutes)
            </label>
            <input type="number" value={duration} onChange={(e) => setDuration(Number(e.target.value))} style={inputStyle} />
          </div>
        </div>
        
        <h3 style={{ color: '#fff', marginBottom: '15px', fontSize: '15px', fontWeight: '600' }}>
          Exercises ({selectedExercises.length})
        </h3>
        
        {selectedExercises.map((se, index) => (
          <div key={index} style={{ background: '#1a1a1a', padding: '18px', borderRadius: '10px', marginBottom: '12px', border: '1px solid #222' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ color: '#ff6b35', fontWeight: '600', fontSize: '13px' }}>Exercise #{index + 1}</span>
              <button onClick={() => removeExercise(index)} style={{
                background: 'transparent', color: '#ff4444', border: '1px solid #ff4444',
                borderRadius: '4px', cursor: 'pointer', padding: '4px 10px', fontSize: '12px'
              }}>
                Remove
              </button>
            </div>
            <select value={se.exercise} onChange={(e) => {
              const updated = [...selectedExercises];
              updated[index].exercise = e.target.value;
              setSelectedExercises(updated);
            }} style={{ ...inputStyle, marginBottom: '12px' }}>
              {exercises.map((ex: any) => (
                <option key={ex._id} value={ex._id}>{ex.name} - {ex.muscleGroup}</option>
              ))}
            </select>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ color: '#888', fontSize: '11px', display: 'block', marginBottom: '4px' }}>REPS</label>
                <input type="number" value={se.sets[0]?.reps || 10} onChange={(e) => {
                  const updated = [...selectedExercises];
                  if (updated[index].sets[0]) updated[index].sets[0].reps = Number(e.target.value);
                  setSelectedExercises(updated);
                }} style={inputStyle} />
              </div>
              <div>
                <label style={{ color: '#888', fontSize: '11px', display: 'block', marginBottom: '4px' }}>WEIGHT (kg)</label>
                <input type="number" value={se.sets[0]?.weight || 0} onChange={(e) => {
                  const updated = [...selectedExercises];
                  if (updated[index].sets[0]) updated[index].sets[0].weight = Number(e.target.value);
                  setSelectedExercises(updated);
                }} style={inputStyle} />
              </div>
            </div>
          </div>
        ))}
        
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <button onClick={addExercise} style={{
            flex: 1, padding: '12px', background: '#1a1a1a',
            color: '#fff', border: '1px solid #333', borderRadius: '8px',
            cursor: 'pointer', fontWeight: '500', fontSize: '14px'
          }}>
            + Add Exercise
          </button>
          <button onClick={saveWorkout} style={{
            flex: 1, padding: '12px', background: '#ff6b35',
            color: '#000', border: 'none', borderRadius: '8px',
            cursor: 'pointer', fontWeight: '600', fontSize: '14px'
          }}>
            Save Workout
          </button>
        </div>
      </div>
    </div>
  );
};

export default WorkoutPlanner;
