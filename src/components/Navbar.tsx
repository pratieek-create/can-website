import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{
      backgroundColor: '#1a3c5e',
      padding: '16px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ color: 'white', fontSize: '20px', fontWeight: 'bold' }}>
        🏏 CAN
      </div>
      <div style={{ display: 'flex', gap: '28px' }}>
        {[
          { label: 'Home', path: '/' },
          { label: 'Teams', path: '/teams' },
          { label: 'Matches', path: '/matches' },
          { label: 'News', path: '/news' },
        ].map(item => (
          <Link
            key={item.label}
            to={item.path}
            style={{ color: '#cdd9e5', fontSize: '15px' }}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;