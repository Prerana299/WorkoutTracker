import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface ProgressProps {
  token: string;
  userId: string;
}

const Progress: React.FC<ProgressProps> = ({ token, userId }) => {
  const [stats, setStats] = useState<any>(null);
  const [workouts, setWorkouts] = useState<any[]>([]);
  const [message, setMessage] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState<string>('');
  const [calories, setCalories] = useState(300);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const statsResponse = await axios.get(`http://localhost:8080/api/progress/stats/${userId}`);
      setStats(statsResponse.data.stats);
      const workoutsResponse = await axios.get(`http://localhost:8080/api/workouts/user/${userId}`);
      setWorkouts(workoutsResponse.data);
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  const openCompleteModal = (workoutId: string) => {
    setSelectedWorkout(workoutId);
    setCalories(300);
    setShowModal(true);
  };

  const completeWorkout = async () => {
    try {
      await axios.put(`http://localhost:8080/api/workouts/${selectedWorkout}`, {
        completed: true,
        caloriesBurned: calories
      });
      setShowModal(false);
      setMessage('Workout completed! Great job!');
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error completing workout:', error);
    }
  };

  const deleteWorkout = async (workoutId: string) => {
    if (window.confirm('Delete this workout?')) {
      try {
        await axios.delete(`http://localhost:8080/api/workouts/${workoutId}`);
        setMessage('Workout deleted');
        fetchData();
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        console.error('Error deleting workout:', error);
      }
    }
  };

  return (
    <div>
      <h1 style={{ color: '#fff', fontSize: '28px', fontWeight: '700', marginBottom: '5px' }}>
        Progress
      </h1>
      <p style={{ color: '#666', margin: '0 0 30px 0', fontSize: '14px' }}>
        Track your fitness journey
      </p>
      
      {message && (
        <div style={{ 
          background: 'rgba(67,233,123,0.08)', color: '#43e97b',
          padding: '12px 16px', borderRadius: '8px', marginBottom: '20px',
          fontSize: '14px', border: '1px solid rgba(67,233,123,0.2)'
        }}>
          {message}
        </div>
      )}
      
      {stats && (
        <div style={{ background: '#111', padding: '25px', borderRadius: '12px', marginBottom: '30px', border: '1px solid #222' }}>
          <h2 style={{ color: '#fff', fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>Your Stats</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px' }}>
            <div style={statStyle()}>
              <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Total Workouts</div>
              <div style={{ fontSize: '36px', fontWeight: '700', color: '#ff6b35' }}>{stats.totalWorkouts}</div>
            </div>
            <div style={statStyle()}>
              <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Total Minutes</div>
              <div style={{ fontSize: '36px', fontWeight: '700', color: '#ff6b35' }}>{stats.totalDuration}</div>
            </div>
            <div style={statStyle()}>
              <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Calories Burned</div>
              <div style={{ fontSize: '36px', fontWeight: '700', color: '#ff6b35' }}>{stats.totalCalories}</div>
            </div>
            <div style={statStyle()}>
              <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Avg Duration</div>
              <div style={{ fontSize: '36px', fontWeight: '700', color: '#ff6b35' }}>{stats.averageDuration} min</div>
            </div>
          </div>
        </div>
      )}
      
      <h2 style={{ color: '#fff', fontSize: '18px', fontWeight: '600', marginBottom: '15px' }}>All Workouts</h2>
      {workouts.length === 0 ? (
        <div style={{ background: '#111', padding: '40px', borderRadius: '12px', textAlign: 'center', border: '2px dashed #222' }}>
          <p style={{ color: '#666', fontSize: '16px' }}>No workouts yet. Go to Planner to create one.</p>
        </div>
      ) : (
        workouts.map((workout) => (
          <div key={workout._id} style={{ 
            background: '#111', padding: '20px', borderRadius: '12px', marginTop: '12px',
            border: '1px solid #222'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, color: '#fff', fontSize: '16px' }}>{workout.name}</h3>
              <span style={{ 
                background: '#1a1a1a',
                color: workout.completed ? '#43e97b' : '#888',
                padding: '4px 14px', borderRadius: '20px',
                fontSize: '12px', fontWeight: '600', textTransform: 'uppercase',
                border: `1px solid ${workout.completed ? '#1a3a1a' : '#333'}`
              }}>
                {workout.completed ? 'Completed' : 'Planned'}
              </span>
            </div>
            <p style={{ marginTop: '8px', color: '#666', fontSize: '13px' }}>
              {new Date(workout.date).toLocaleDateString()} - {workout.duration} min
              {workout.caloriesBurned ? ` - ${workout.caloriesBurned} cal` : ''}
            </p>
            <p style={{ color: '#888', fontSize: '13px' }}>Exercises: {workout.exercises?.length || 0}</p>
            {!workout.completed && (
              <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                <button onClick={() => openCompleteModal(workout._id)} style={{
                  padding: '8px 20px', background: '#ff6b35', color: '#fff',
                  border: 'none', borderRadius: '6px', cursor: 'pointer',
                  fontWeight: '600', fontSize: '13px'
                }}>
                  Complete Workout
                </button>
                <button onClick={() => deleteWorkout(workout._id)} style={{
                  padding: '8px 20px', background: 'transparent', color: '#ff4444',
                  border: '1px solid #ff4444', borderRadius: '6px', cursor: 'pointer',
                  fontWeight: '500', fontSize: '13px'
                }}>
                  Delete
                </button>
              </div>
            )}
          </div>
        ))
      )}

      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.85)', display: 'flex',
          justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
          <div style={{
            background: '#111', padding: '35px', borderRadius: '14px',
            border: '1px solid #333', maxWidth: '400px', width: '90%'
          }}>
            <h2 style={{ color: '#fff', marginBottom: '8px', fontSize: '20px' }}>Complete Workout</h2>
            <p style={{ color: '#666', marginBottom: '20px', fontSize: '14px' }}>
              How many calories did you burn?
            </p>
            <input
              type="number" value={calories}
              onChange={(e) => setCalories(Number(e.target.value))}
              style={{
                width: '100%', padding: '14px', borderRadius: '8px',
                border: '1px solid #333', background: '#1a1a1a',
                color: '#fff', fontSize: '16px', marginBottom: '20px',
                outline: 'none', boxSizing: 'border-box'
              }}
            />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={completeWorkout} style={{
                flex: 1, padding: '12px', background: '#ff6b35',
                color: '#fff', border: 'none', borderRadius: '8px',
                cursor: 'pointer', fontWeight: '600'
              }}>
                Save
              </button>
              <button onClick={() => setShowModal(false)} style={{
                flex: 1, padding: '12px', background: '#1a1a1a',
                color: '#fff', border: '1px solid #333', borderRadius: '8px',
                cursor: 'pointer', fontWeight: '500'
              }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const statStyle = (): React.CSSProperties => ({
  background: '#1a1a1a',
  padding: '22px',
  borderRadius: '10px',
  border: '1px solid #222',
  textAlign: 'center'
});

export default Progress;
