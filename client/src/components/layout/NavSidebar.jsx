import { Drawer, List, ListItem, ListItemIcon, Tooltip } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../../services/api';

const SIDEBAR_WIDTH = 64;

export default function NavSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNewOffer = async () => {
    try {
      const res = await api.post('/offers', { title: 'New Offer' });
      navigate(`/offers/${res.data.id}?openAgent=1`);
    } catch {
      navigate('/dashboard');
    }
  };

  const items = [
    { icon: <DashboardIcon />, label: 'Dashboard', action: () => navigate('/dashboard'), path: '/dashboard' },
    { icon: <AddCircleOutlineIcon />, label: 'New Offer', action: handleNewOffer, path: '/wizard' },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: SIDEBAR_WIDTH,
          boxSizing: 'border-box',
          backgroundColor: '#212121',
          borderRight: '1px solid rgba(255,255,255,0.05)',
          top: 64,
          height: 'calc(100% - 64px)',
          overflowX: 'hidden',
        },
      }}
    >
      <List sx={{ pt: 1 }}>
        {items.map((item) => {
          const isActive =
            location.pathname === item.path ||
            (item.path === '/wizard' && location.pathname.startsWith('/wizard'));
          return (
            <Tooltip key={item.label} title={item.label} placement="right">
              <ListItem
                onClick={item.action}
                sx={{
                  justifyContent: 'center',
                  py: 1.5,
                  px: 0,
                  cursor: 'pointer',
                  mx: '4px',
                  borderRadius: '4px',
                  '&:hover': { backgroundColor: '#313131' },
                  backgroundColor: isActive ? '#313131' : 'transparent',
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    color: isActive ? '#c5a95e' : 'rgba(255,255,255,0.5)',
                    '& svg': { fontSize: '1.4rem' },
                  }}
                >
                  {item.icon}
                </ListItemIcon>
              </ListItem>
            </Tooltip>
          );
        })}
      </List>
    </Drawer>
  );
}
