import { Box } from '@mui/material';
import AppHeader from './AppHeader';
import NavSidebar from './NavSidebar';
import { Outlet } from 'react-router-dom';

export default function MainLayout() {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#111111' }}>
      <AppHeader />
      <NavSidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          mt: '64px',
          ml: '64px',
          p: { xs: 2, md: 3 },
          minHeight: 'calc(100vh - 64px)',
          background:
            'radial-gradient(128.47% 143.33% at 16.53% -13.52%, #414245 0%, #1F2025 49.69%, #2C2D33 100%)',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
