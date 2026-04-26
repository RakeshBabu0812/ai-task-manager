import { useState } from 'react';
import { Sparkles, Send } from 'lucide-react';

const AIPrompt = ({ onSuggest }) => {
  const [goal, setGoal] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!goal.trim() || isLoading) return;

    setIsLoading(true);
    try {
      await onSuggest(goal);
      setGoal('');
    } catch (error) {
      console.error('Failed to get AI suggestions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel" style={{ marginBottom: '2rem', background: 'linear-gradient(145deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%)', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#a8c0ff' }}>
        <Sparkles size={20} />
        <h3 style={{ margin: 0, fontSize: '1.2rem' }}>AI Task Assistant</h3>
      </div>
      
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>
        Tell me your goal (e.g., "Plan my morning routine" or "Prepare for a job interview"), and I'll generate a structured list of tasks for you.
      </p>

      <div className="ai-prompt">
        <input
          type="text"
          placeholder="What do you want to achieve?"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          disabled={isLoading}
          style={{ borderColor: 'rgba(99, 102, 241, 0.5)' }}
        />
        <button 
          type="submit" 
          className="btn" 
          disabled={!goal.trim() || isLoading}
          style={{ padding: '0.5rem 1rem' }}
        >
          {isLoading ? (
            <div className="loader" />
          ) : (
            <><Send size={16} /> Ask AI</>
          )}
        </button>
      </div>
    </form>
  );
};

export default AIPrompt;
