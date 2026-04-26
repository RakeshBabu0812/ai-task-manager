import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskItem from '../components/TaskItem';
import TaskForm from '../components/TaskForm';
import AIPrompt from '../components/AIPrompt';
import { taskService, aiService } from '../services/api';

const Dashboard = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchTasks = async () => {
      try {
        const data = await taskService.getTasks();
        setTasks(data);
      } catch (error) {
        console.error('Failed to fetch tasks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [user, navigate]);

  const handleAddTask = async (taskData) => {
    try {
      const newTask = await taskService.createTask(taskData);
      setTasks([newTask, ...tasks]);
    } catch (error) {
      console.error('Failed to add task:', error);
    }
  };

  const handleUpdateTask = async (id, taskData) => {
    try {
      const updatedTask = await taskService.updateTask(id, taskData);
      setTasks(tasks.map(t => t._id === id ? updatedTask : t));
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await taskService.deleteTask(id);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const handleAISuggest = async (goal) => {
    try {
      const suggestedTasks = await aiService.suggestTasks(goal);
      setTasks([...suggestedTasks, ...tasks]);
    } catch (error) {
      console.error('Failed to suggest tasks:', error);
      throw error;
    }
  };

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', marginTop: '5rem' }}><div className="loader" style={{ width: '3rem', height: '3rem', borderColor: 'rgba(255,255,255,0.1)', borderLeftColor: 'var(--accent-primary)' }} /></div>;
  }

  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  return (
    <div className="container animate-fade-in">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>Your Tasks</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage your day and let AI help you plan better.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        <div>
          <AIPrompt onSuggest={handleAISuggest} />
          <TaskForm onAdd={handleAddTask} />
          
          {tasks.length === 0 ? (
            <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>No tasks yet. Add one or ask AI to suggest some!</p>
            </div>
          ) : (
            <div className="task-list">
              {pendingTasks.length > 0 && (
                <>
                  <h3 style={{ color: 'var(--text-secondary)', margin: '1rem 0 0.5rem 0', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pending</h3>
                  {pendingTasks.map(task => (
                    <TaskItem 
                      key={task._id} 
                      task={task} 
                      onUpdate={handleUpdateTask} 
                      onDelete={handleDeleteTask} 
                    />
                  ))}
                </>
              )}

              {completedTasks.length > 0 && (
                <>
                  <h3 style={{ color: 'var(--text-secondary)', margin: '2rem 0 0.5rem 0', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Completed</h3>
                  {completedTasks.map(task => (
                    <TaskItem 
                      key={task._id} 
                      task={task} 
                      onUpdate={handleUpdateTask} 
                      onDelete={handleDeleteTask} 
                    />
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
