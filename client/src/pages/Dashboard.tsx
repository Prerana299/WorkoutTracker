import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

interface DashboardProps {
  token: string;
  userId: string;
}

const Dashboard: React.FC<DashboardProps> = ({ token, userId }) => {
  const [stats, setStats] = useState<any>(null);
  const [recentWorkouts, setRecentWorkouts] = useState<any[]>([]);
  const [workoutDates, setWorkoutDates] = useState<Date[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [dateWorkouts, setDateWorkouts] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
    fetchAllWorkouts();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/progress/stats/${userId}`);
      setStats(response.data.stats);
      setRecentWorkouts(response.data.recentWorkouts || []);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchAllWorkouts = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/workouts/user/${userId}`);
      const dates = response.data.map((w: any) => new Date(w.date));
      setWorkoutDates(dates);
    } catch (error) {
      console.error('Error fetching workouts:', error);
    }
  };

  const isWorkoutDay = (date: Date) => {
    return workoutDates.some(
      workoutDate =>
        workoutDate.getFullYear() === date.getFullYear() &&
        workoutDate.getMonth() === date.getMonth() &&
        workoutDate.getDate() === date.getDate()
    );
  };

  const handleDateClick = async (date: Date) => {
    setSelectedDate(date);
    try {
      const response = await axios.get(`http://localhost:8080/api/workouts/user/${userId}`);
      const dayWorkouts = response.data.filter((w: any) => {
        const wDate = new Date(w.date);
        return (
          wDate.getFullYear() === date.getFullYear() &&
          wDate.getMonth() === date.getMonth() &&
          wDate.getDate() === date.getDate()
        );
      });
      setDateWorkouts(dayWorkouts);
    } catch (error) {
      console.error('Error fetching day workouts:', error);
    }
  };

  return (
    <div>
      <h1 style={{ color: '#fff', fontSize: '28px', fontWeight: '700', marginBottom: '5px' }}>
        Dashboard
      </h1>
      <p style={{ color: '#666', margin: '0 0 30px 0', fontSize: '14px' }}>
        Your fitness overview at a glance
      </p>
      
      {stats && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={statCardStyle()}>
            <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>Total Workouts</div>
            <div style={{ fontSize: '42px', fontWeight: '700', color: '#ff6b35' }}>{stats.totalWorkouts}</div>
          </div>
          <div style={statCardStyle()}>
            <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>Total Minutes</div>
            <div style={{ fontSize: '42px', fontWeight: '700', color: '#ff6b35' }}>{stats.totalDuration}</div>
          </div>
          <div style={statCardStyle()}>
            <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>Calories Burned</div>
            <div style={{ fontSize: '42px', fontWeight: '700', color: '#ff6b35' }}>{stats.totalCalories}</div>
          </div>
          <div style={statCardStyle()}>
            <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>Avg Duration</div>
            <div style={{ fontSize: '42px', fontWeight: '700', color: '#ff6b35' }}>{stats.averageDuration} min</div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: '12px', marginBottom: '30px', flexWrap: 'wrap' }}>
        <button onClick={() => navigate('/planner')} style={{
          padding: '12px 28px', background: '#ff6b35', color: '#000',
          border: 'none', borderRadius: '8px', cursor: 'pointer',
          fontSize: '14px', fontWeight: '600', letterSpacing: '0.5px'
        }}>
          + New Workout
        </button>
        <button onClick={() => navigate('/progress')} style={{
          padding: '12px 28px', background: '#1a1a1a', color: '#fff',
          border: '1px solid #333', borderRadius: '8px', cursor: 'pointer',
          fontSize: '14px', fontWeight: '500', letterSpacing: '0.5px'
        }}>
          View Progress
        </button>
        <button onClick={() => navigate('/exercises')} style={{
          padding: '12px 28px', background: '#1a1a1a', color: '#fff',
          border: '1px solid #333', borderRadius: '8px', cursor: 'pointer',
          fontSize: '14px', fontWeight: '500', letterSpacing: '0.5px'
        }}>
          Exercise Library
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px' }}>
        <div style={{
          background: '#111',
          padding: '25px',
          borderRadius: '12px',
          border: '1px solid #222'
        }}>
          <h3 style={{ color: '#fff', marginBottom: '5px', fontSize: '16px', fontWeight: '600' }}>
            Workout Calendar
          </h3>
          <p style={{ color: '#666', marginBottom: '15px', fontSize: '13px' }}>
            Track your workout consistency
          </p>
          <Calendar
            onChange={(date: any) => handleDateClick(date)}
            value={selectedDate}
            tileClassName={({ date }: { date: Date }) => {
              const isWorkout = isWorkoutDay(date);
              const isToday = date.toDateString() === new Date().toDateString();
              if (isToday && isWorkout) return 'today-workout';
              if (isToday) return 'today-date';
              if (isWorkout) return 'workout-day';
              return null;
            }}
          />
          <style>{`
            .workout-day { background: #ff6b35 !important; color: #000 !important; font-weight: 600 !important; border-radius: 50% !important; }
            .today-date { background: #1a1a1a !important; color: #ff6b35 !important; border-radius: 50% !important; font-weight: 600 !important; border: 1px solid #ff6b35 !important; }
            .today-workout { background: #ff6b35 !important; color: #000 !important; font-weight: 700 !important; border-radius: 50% !important; }
            .react-calendar { background: transparent !important; border: none !important; color: #fff !important; width: 100% !important; }
            .react-calendar__tile { color: #888 !important; padding: 8px !important; }
            .react-calendar__navigation button { color: #ff6b35 !important; font-size: 16px !important; }
            .react-calendar__month-view__weekdays { color: #ff6b35 !important; font-size: 12px !important; }
            .react-calendar__tile--active { background: rgba(255,107,53,0.1) !important; }
          `}</style>
        </div>

        <div>
          <div style={{
            background: '#111', padding: '25px',
            borderRadius: '12px', border: '1px solid #222', marginBottom: '20px'
          }}>
            <h3 style={{ color: '#fff', marginBottom: '15px', fontSize: '16px', fontWeight: '600' }}>
              Workouts on {selectedDate.toLocaleDateString()}
            </h3>
            {dateWorkouts.length === 0 ? (
              <p style={{ color: '#666', fontSize: '14px' }}>
                {selectedDate.toDateString() === new Date().toDateString() 
                  ? 'No workouts planned for today.' 
                  : 'No workouts on this day.'}
              </p>
            ) : (
              dateWorkouts.map((workout, index) => (
                <div key={index} style={{
                  background: '#1a1a1a', padding: '12px', borderRadius: '8px', marginTop: '8px',
                  border: '1px solid #222'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong style={{ color: '#fff' }}>{workout.name}</strong>
                    <span style={{ color: workout.completed ? '#43e97b' : '#888', fontSize: '12px' }}>
                      {workout.completed ? 'DONE' : 'PLANNED'}
                    </span>
                  </div>
                  <div style={{ color: '#666', fontSize: '12px', marginTop: '4px' }}>
                    {workout.duration} min
                    {workout.caloriesBurned ? ` - ${workout.caloriesBurned} cal` : ''}
                  </div>
                </div>
              ))
            )}
          </div>

          <div style={{
            background: '#111', padding: '20px',
            borderRadius: '12px', border: '1px solid #222'
          }}>
            <h3 style={{ color: '#fff', marginBottom: '5px', fontSize: '16px', fontWeight: '600' }}>
              Legend
            </h3>
            <p style={{ color: '#666', marginBottom: '15px', fontSize: '13px' }}>
              Calendar color indicators
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '16px', height: '16px', background: '#ff6b35', borderRadius: '50%' }}></div>
                <span style={{ color: '#999', fontSize: '13px' }}>Day with a workout</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '16px', height: '16px', background: '#1a1a1a', borderRadius: '50%', border: '1px solid #ff6b35' }}></div>
                <span style={{ color: '#999', fontSize: '13px' }}>Today's date</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <h2 style={{ color: '#fff', marginTop: '35px', marginBottom: '15px', fontSize: '20px', fontWeight: '600' }}>
        Recent Workouts
      </h2>
      {recentWorkouts.length === 0 ? (
        <div style={{ 
          background: '#111', padding: '40px', borderRadius: '12px',
          textAlign: 'center', border: '2px dashed #222'
        }}>
          <p style={{ color: '#666', fontSize: '16px' }}>No workouts yet. Start your fitness journey today.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '10px' }}>
          {recentWorkouts.map((workout: any, index: number) => (
            <div key={index} style={{ 
              background: '#111', padding: '18px', borderRadius: '10px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              border: '1px solid #222'
            }}>
              <div>
                <h3 style={{ margin: 0, color: '#fff', fontSize: '16px' }}>{workout.name}</h3>
                <p style={{ margin: '4px 0 0 0', color: '#666', fontSize: '13px' }}>
                  {new Date(workout.date).toLocaleDateString()} - {workout.duration} min
                  {workout.caloriesBurned ? ` - ${workout.caloriesBurned} cal` : ''}
                </p>
              </div>
              <span style={{
                background: '#1a1a1a',
                color: workout.completed ? '#43e97b' : '#888',
                padding: '4px 14px', borderRadius: '20px',
                fontWeight: '600', fontSize: '12px', textTransform: 'uppercase',
                border: `1px solid ${workout.completed ? '#1a3a1a' : '#333'}`
              }}>
                {workout.completed ? 'Done' : 'Planned'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const statCardStyle = (): React.CSSProperties => ({
  background: '#1a1a1a',
  padding: '28px',
  borderRadius: '10px',
  border: '1px solid #222',
  textAlign: 'center'
});

export default Dashboard;
