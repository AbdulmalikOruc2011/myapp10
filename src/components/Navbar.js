import { useContext } from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CustomThemeContext } from '../context/CustomThemeContext';
const Navbar = () => {
  const { user, logoutUser } = useContext(AuthContext);
  const { mode, toggleMode } = useContext(CustomThemeContext);
  const navigate = useNavigate();
  const handleLogout = () => {
    logoutUser();
    navigate('/signin');
  };
  return (
    <AppBar position="sticky" sx={{ width: '100%', top: 0, left: 0, right: 0, m: 0, backgroundColor: mode === 'light' ? 'rgba(44, 62, 80, 0.95)' : 'rgba(30, 30, 30, 0.95)', backdropFilter: 'blur(10px)', boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h6" component={Link} to={user ? "/" : "/signin"} sx={{ textDecoration: 'none', color: '#fff', fontWeight: 800, letterSpacing: '0.5px', transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.02)' } }}>
          📚 BookNest
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <Button onClick={toggleMode} color="inherit" sx={{ borderRadius: '8px', textTransform: 'none', fontWeight: 700, backgroundColor: 'rgba(255, 255, 255, 0.1)', '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.2)' }, mr: 1 }}>
            {mode === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </Button>
          {user ? (
            <>
              <Button color="inherit" component={Link} to="/" sx={{ borderRadius: '8px', fontWeight: 700, textTransform: 'none', '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } }}>Catalog</Button>
              <Button color="inherit" component={Link} to="/reading-list" sx={{ borderRadius: '8px', fontWeight: 700, textTransform: 'none', '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } }}>My List</Button>
              <Button color="inherit" component={Link} to="/add-book" sx={{ borderRadius: '8px', fontWeight: 700, textTransform: 'none', '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' } }}>Add Book</Button>
              <Button variant="contained" onClick={handleLogout} sx={{ borderRadius: '8px', backgroundColor: '#e74c3c', fontWeight: 700, textTransform: 'none', transition: 'all 0.3s', '&:hover': { backgroundColor: '#c0392b', transform: 'translateY(-2px)' } }}>Logout</Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/signin" sx={{ borderRadius: '8px', fontWeight: 700, textTransform: 'none' }}>Sign In</Button>
              <Button color="inherit" component={Link} to="/signup" sx={{ borderRadius: '8px', fontWeight: 700, textTransform: 'none' }}>Sign Up</Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
export default Navbar;