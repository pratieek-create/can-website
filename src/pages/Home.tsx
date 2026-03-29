const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div style={{
        backgroundColor: '#1a3c5e',
        color: 'white',
        padding: '80px 40px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '42px', marginBottom: '16px' }}>
          Cricket Association of Nepal
        </h1>
        <p style={{ fontSize: '18px', color: '#cdd9e5', marginBottom: '32px' }}>
          Official home of Nepal cricket — players, matches, tournaments & more.
        </p>
        <button style={{
          backgroundColor: '#e63946',
          color: 'white',
          border: 'none',
          padding: '14px 32px',
          borderRadius: '8px',
          fontSize: '16px',
          cursor: 'pointer'
        }}>
          View Upcoming Matches
        </button>
      </div>

      {/* Stats Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '60px',
        padding: '40px',
        backgroundColor: 'white',
        borderBottom: '1px solid #e2e8f0'
      }}>
        {[
          { number: '15+', label: 'Active Players' },
          { number: '120+', label: 'Matches Played' },
          { number: '8', label: 'Tournaments' },
          { number: '2004', label: 'ICC Member Since' },
        ].map(stat => (
          <div key={stat.label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a3c5e' }}>
              {stat.number}
            </div>
            <div style={{ color: '#64748b', marginTop: '4px' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;