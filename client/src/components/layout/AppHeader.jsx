import { AppBar, Toolbar, Typography, IconButton, Avatar, Box } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/slices/authSlice';
import { useNavigate } from 'react-router-dom';

export default function AppHeader() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        background: 'linear-gradient(302.49deg, #303138 5.49%, #222226 83.54%)',
        boxShadow: '2px 4px 22.8px 0 rgba(15,16,17,0.51)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        height: 64,
      }}
    >
      <Toolbar sx={{ height: 64, minHeight: '64px !important', px: { xs: 2, md: 3 } }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: '#c5a95e',
            letterSpacing: 1,
            flexGrow: 1,
            fontFamily: 'Open Sans, sans-serif',
          }}
        >
          OfferGenie
        </Typography>

        {user && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar
              sx={{
                width: 32,
                height: 32,
                bgcolor: '#c5a95e',
                color: '#111',
                fontSize: '0.85rem',
                fontWeight: 700,
              }}
            >
              {user.name?.charAt(0).toUpperCase()}
            </Avatar>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', display: { xs: 'none', sm: 'block' } }}>
              {user.name}
            </Typography>
            <IconButton
              onClick={handleLogout}
              size="small"
              sx={{ color: 'rgba(255,255,255,0.5)', '&:hover': { color: '#c5a95e' } }}
            >
              <LogoutIcon fontSize="small" />
            </IconButton>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
}
