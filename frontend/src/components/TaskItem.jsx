import { CheckCircle2, Circle, Trash2, Clock } from 'lucide-react';

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const isCompleted = task.status === 'completed';

  const toggleStatus = () => {
    onUpdate(task._id, { status: isCompleted ? 'pending' : 'completed' });
  };

  return (
    <div className="task-item glass-panel animate-fade-in" style={{ padding: '1rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
      <button 
        onClick={toggleStatus}
        style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: isCompleted ? 'var(--success)' : 'var(--text-secondary)', marginTop: '0.25rem' }}
      >
        {isCompleted ? <CheckCircle2 size={24} /> : <Circle size={24} />}
      </button>
      
      <div className="task-content">
        <h3 className={`task-title ${isCompleted ? 'completed-text' : ''}`}>{task.title}</h3>
        {task.description && (
          <p className={`task-desc ${isCompleted ? 'completed-text' : ''}`}>{task.description}</p>
        )}
        
        <div className="task-meta">
          <span className={`badge badge-priority-${task.priority}`}>
            {task.priority}
          </span>
          <span className={`badge badge-status-${task.status}`}>
            {task.status}
          </span>
          {task.createdAt && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <Clock size={12} />
              {new Date(task.createdAt).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button 
          onClick={() => onDelete(task._id)}
          className="btn btn-secondary btn-danger"
          style={{ padding: '0.5rem', borderRadius: '8px' }}
          aria-label="Delete task"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
