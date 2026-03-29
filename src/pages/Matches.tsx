import { useState, useEffect } from 'react';
import  type { Match } from '../types/index';

const mockMatches: Match[] = [
  {
    _id: "1",
    teamA: "Nepal",
    teamB: "UAE",
    date: "2025-04-10",
    venue: "TU Cricket Ground, Kathmandu",
    status: "upcoming"
  },
  {
    _id: "2",
    teamA: "Nepal",
    teamB: "Oman",
    date: "2025-03-22",
    venue: "Kirtipur, Kathmandu",
    result: "Nepal won by 6 wickets",
    status: "completed"
  },
  {
    _id: "3",
    teamA: "Nepal",
    teamB: "Canada",
    date: "2025-04-15",
    venue: "Mulpani, Kathmandu",
    status: "upcoming"
  }
];

const statusColor: Record<string, string> = {
  upcoming: "#f59e0b",
  live: "#ef4444",
  completed: "#10b981"
};

const Matches = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    setMatches(mockMatches);
  }, []);

  const filtered = filter === 'all'
    ? matches
    : matches.filter(m => m.status === filter);

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '0 24px' }}>
      <h1 style={{ marginBottom: '24px' }}>Fixtures & Results</h1>

      {/* Filter Buttons */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '28px' }}>
        {['all', 'upcoming', 'live', 'completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              border: 'none',
              cursor: 'pointer',
              backgroundColor: filter === f ? '#1a3c5e' : '#e2e8f0',
              color: filter === f ? 'white' : '#475569',
              fontWeight: filter === f ? 'bold' : 'normal',
              textTransform: 'capitalize'
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Match Cards */}
      {filtered.map(match => (
        <div key={match._id} style={{
          border: '1px solid #e2e8f0',
          borderRadius: '10px',
          padding: '20px',
          marginBottom: '16px',
          backgroundColor: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h3 style={{ marginBottom: '8px' }}>
              {match.teamA} vs {match.teamB}
            </h3>
            <p style={{ color: '#64748b', margin: '4px 0' }}>📍 {match.venue}</p>
            <p style={{ color: '#64748b' }}>📅 {match.date}</p>
            {match.result && (
              <p style={{ color: '#10b981', marginTop: '6px' }}>✅ {match.result}</p>
            )}
          </div>
          <span style={{
            backgroundColor: statusColor[match.status] + '22',
            color: statusColor[match.status],
            padding: '6px 16px',
            borderRadius: '20px',
            fontWeight: 'bold',
            textTransform: 'capitalize',
            whiteSpace: 'nowrap'
          }}>
            {match.status}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Matches;