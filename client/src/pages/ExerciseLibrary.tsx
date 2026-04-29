import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface ExerciseLibraryProps {
  token: string;
}

const difficultyColors: any = {
  'beginner': '#43e97b',
  'intermediate': '#ff6b35',
  'advanced': '#ff4444'
};

const categories = ['strength', 'cardio', 'flexibility', 'balance'];
const difficulties = ['beginner', 'intermediate', 'advanced'];

const ExerciseLibrary: React.FC<ExerciseLibraryProps> = ({ token }) => {
  const [exercises, setExercises] = useState<any[]>([]);
  const [selectedExercise, setSelectedExercise] = useState<any>(null);
  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);
  
  // New exercise form state
  const [newExercise, setNewExercise] = useState({
    name: '',
    category: 'strength',
    muscleGroup: '',
    equipment: '',
    description: '',
    difficulty: 'beginner',
    instructions: ''
  });

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/exercises');
      setExercises(response.data);
    } catch (error) {
      console.error('Error fetching exercises:', error);
    }
  };

  const seedExercises = async () => {
    try {
      setMessage('Adding exercises...');
      await axios.post('http://localhost:8080/api/exercises/seed');
      fetchExercises();
      setMessage('Exercises added!');
      setTimeout(() => setMessage(''), 2000);
    } catch (error: any) {
      setMessage('Already exists or error');
      setTimeout(() => setMessage(''), 2000);
    }
  };

  const handleAddExercise = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const exerciseData = {
        name: newExercise.name,
        category: newExercise.category,
        muscleGroup: newExercise.muscleGroup,
        equipment: newExercise.equipment.split(',').map((s: string) => s.trim()).filter((s: string) => s),
        description: newExercise.description,
        difficulty: newExercise.difficulty,
        instructions: newExercise.instructions.split('\n').map((s: string) => s.trim()).filter((s: string) => s)
      };
      
      await axios.post('http://localhost:8080/api/exercises', exerciseData);
      setMessage('Exercise added successfully!');
      setShowForm(false);
      setNewExercise({ name: '', category: 'strength', muscleGroup: '', equipment: '', description: '', difficulty: 'beginner', instructions: '' });
      fetchExercises();
      setTimeout(() => setMessage(''), 3000);
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Error adding exercise');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '12px', borderRadius: '8px',
    border: '1px solid #333', background: '#1a1a1a', color: '#fff',
    fontSize: '14px', outline: 'none', boxSizing: 'border-box'
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ color: '#fff', fontSize: '28px', fontWeight: '700', margin: '0 0 5px 0' }}>
            Exercise Library
          </h1>
          <p style={{ color: '#666', margin: 0, fontSize: '14px' }}>
            Browse, add and manage exercises
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setShowForm(!showForm)} style={{
            padding: '12px 24px',
            background: showForm ? '#333' : '#ff6b35',
            color: showForm ? '#fff' : '#000',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '14px'
          }}>
            {showForm ? 'CLOSE FORM' : '+ ADD EXERCISE'}
          </button>
          <button onClick={seedExercises} style={{
            padding: '12px 24px',
            background: '#1a1a1a',
            color: '#fff',
            border: '1px solid #333',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '500',
            fontSize: '14px'
          }}>
            SEED DEFAULTS
          </button>
        </div>
      </div>
      
      {message && (
        <div style={{ 
          background: message.includes('Error') ? 'rgba(255,68,68,0.1)' : 'rgba(67,233,123,0.1)',
          color: message.includes('Error') ? '#ff4444' : '#43e97b',
          padding: '12px 16px',
          borderRadius: '8px',
          marginBottom: '20px',
          fontSize: '14px',
          border: `1px solid ${message.includes('Error') ? 'rgba(255,68,68,0.3)' : 'rgba(67,233,123,0.3)'}`
        }}>
          {message}
        </div>
      )}

      {/* Add Exercise Form */}
      {showForm && (
        <div style={{
          background: '#111', padding: '25px', borderRadius: '12px',
          border: '1px solid #222', marginBottom: '25px'
        }}>
          <h3 style={{ color: '#fff', marginBottom: '20px', fontSize: '18px' }}>Add New Exercise</h3>
          <form onSubmit={handleAddExercise}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
              <div>
                <label style={{ color: '#888', fontSize: '12px', display: 'block', marginBottom: '4px' }}>NAME</label>
                <input type="text" placeholder="Exercise name" value={newExercise.name} onChange={(e) => setNewExercise({...newExercise, name: e.target.value})} required style={inputStyle} />
              </div>
              <div>
                <label style={{ color: '#888', fontSize: '12px', display: 'block', marginBottom: '4px' }}>MUSCLE GROUP</label>
                <input type="text" placeholder="e.g., Chest, Legs" value={newExercise.muscleGroup} onChange={(e) => setNewExercise({...newExercise, muscleGroup: e.target.value})} required style={inputStyle} />
              </div>
              <div>
                <label style={{ color: '#888', fontSize: '12px', display: 'block', marginBottom: '4px' }}>CATEGORY</label>
                <select value={newExercise.category} onChange={(e) => setNewExercise({...newExercise, category: e.target.value})} style={inputStyle}>
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label style={{ color: '#888', fontSize: '12px', display: 'block', marginBottom: '4px' }}>DIFFICULTY</label>
                <select value={newExercise.difficulty} onChange={(e) => setNewExercise({...newExercise, difficulty: e.target.value})} style={inputStyle}>
                  {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label style={{ color: '#888', fontSize: '12px', display: 'block', marginBottom: '4px' }}>EQUIPMENT (comma separated)</label>
                <input type="text" placeholder="e.g., Barbell, Bench" value={newExercise.equipment} onChange={(e) => setNewExercise({...newExercise, equipment: e.target.value})} style={inputStyle} />
              </div>
              <div>
                <label style={{ color: '#888', fontSize: '12px', display: 'block', marginBottom: '4px' }}>DESCRIPTION</label>
                <input type="text" placeholder="Brief description" value={newExercise.description} onChange={(e) => setNewExercise({...newExercise, description: e.target.value})} required style={inputStyle} />
              </div>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ color: '#888', fontSize: '12px', display: 'block', marginBottom: '4px' }}>INSTRUCTIONS (one per line)</label>
              <textarea placeholder="Step 1&#10;Step 2&#10;Step 3" value={newExercise.instructions} onChange={(e) => setNewExercise({...newExercise, instructions: e.target.value})} required style={{...inputStyle, minHeight: '100px', resize: 'vertical'}} />
            </div>
            <button type="submit" style={{
              padding: '12px 30px', background: '#43e97b', color: '#000',
              border: 'none', borderRadius: '8px', cursor: 'pointer',
              fontWeight: '600', fontSize: '14px'
            }}>
              SAVE EXERCISE
            </button>
          </form>
        </div>
      )}
      
      {selectedExercise ? (
        <div style={{
          background: '#111',
          padding: '30px',
          borderRadius: '12px',
          border: '1px solid #222',
          marginBottom: '20px'
        }}>
          <button onClick={() => setSelectedExercise(null)} style={{
            background: 'transparent', color: '#ff6b35', border: 'none',
            cursor: 'pointer', fontSize: '14px', marginBottom: '20px'
          }}>
            &larr; Back to all exercises
          </button>
          <h2 style={{ color: '#fff', fontSize: '24px', marginBottom: '20px' }}>
            {selectedExercise.name}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '25px' }}>
            <div>
              <div style={{ color: '#666', fontSize: '12px', marginBottom: '4px' }}>CATEGORY</div>
              <div style={{ color: '#fff', fontSize: '14px' }}>{selectedExercise.category}</div>
            </div>
            <div>
              <div style={{ color: '#666', fontSize: '12px', marginBottom: '4px' }}>MUSCLE GROUP</div>
              <div style={{ color: '#fff', fontSize: '14px' }}>{selectedExercise.muscleGroup}</div>
            </div>
            <div>
              <div style={{ color: '#666', fontSize: '12px', marginBottom: '4px' }}>DIFFICULTY</div>
              <span style={{
                background: difficultyColors[selectedExercise.difficulty] || '#666',
                color: '#000',
                padding: '3px 12px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: '600',
                textTransform: 'uppercase'
              }}>
                {selectedExercise.difficulty}
              </span>
            </div>
            <div>
              <div style={{ color: '#666', fontSize: '12px', marginBottom: '4px' }}>EQUIPMENT</div>
              <div style={{ color: '#fff', fontSize: '14px' }}>
                {selectedExercise.equipment?.join(', ') || 'None'}
              </div>
            </div>
          </div>
          <p style={{ color: '#aaa', lineHeight: '1.6', marginBottom: '25px' }}>
            {selectedExercise.description}
          </p>
          <div>
            <div style={{ color: '#666', fontSize: '12px', marginBottom: '10px' }}>INSTRUCTIONS</div>
            <ol style={{ color: '#aaa', paddingLeft: '20px', lineHeight: '2' }}>
              {selectedExercise.instructions?.map((instruction: string, i: number) => (
                <li key={i}>{instruction}</li>
              ))}
            </ol>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
          {exercises.length === 0 ? (
            <div style={{ 
              gridColumn: '1/-1', textAlign: 'center', padding: '60px',
              background: '#111', borderRadius: '12px', border: '2px dashed #222', color: '#666'
            }}>
              <p style={{ fontSize: '18px' }}>No exercises found</p>
              <p style={{ fontSize: '14px' }}>Click "+ ADD EXERCISE" or "SEED DEFAULTS"</p>
            </div>
          ) : (
            exercises.map((exercise) => (
              <div
                key={exercise._id}
                onClick={() => setSelectedExercise(exercise)}
                style={{
                  background: '#111',
                  padding: '25px',
                  borderRadius: '12px',
                  border: '1px solid #222',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
                  <h3 style={{ color: '#fff', margin: 0, fontSize: '18px' }}>{exercise.name}</h3>
                  <span style={{
                    background: difficultyColors[exercise.difficulty] || '#666',
                    color: '#000',
                    padding: '3px 10px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: '600',
                    textTransform: 'uppercase'
                  }}>
                    {exercise.difficulty}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '30px', marginBottom: '12px' }}>
                  <div style={{ color: '#666', fontSize: '12px' }}>{exercise.category}</div>
                  <div style={{ color: '#888', fontSize: '12px' }}>{exercise.muscleGroup}</div>
                </div>
                <p style={{ color: '#888', fontSize: '13px', lineHeight: '1.5', margin: 0 }}>
                  {exercise.description?.substring(0, 100)}...
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default ExerciseLibrary;
