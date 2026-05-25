import { Box, Typography } from '@mui/material';
import GradientButton from '../../components/common/GradientButton';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#111111',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
      }}
    >
      <Typography variant="h2" sx={{ color: '#c5a95e', fontWeight: 700 }}>404</Typography>
      <Typography variant="h6" sx={{ color: 'white' }}>Page not found</Typography>
      <GradientButton onClick={() => navigate('/dashboard')}>Go to Dashboard</GradientButton>
    </Box>
  );
}
