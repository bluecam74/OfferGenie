import { Button } from '@mui/material';

export default function GradientButton({ children, sx, ...props }) {
  return (
    <Button
      variant="contained"
      sx={{
        background: 'linear-gradient(94.86deg, #F3D997 16.35%, #C8A854 82.16%)',
        color: '#111111',
        fontWeight: 600,
        fontFamily: 'Open Sans, sans-serif',
        textTransform: 'none',
        borderRadius: '8px',
        px: 3,
        py: 1,
        '&:hover': {
          background: 'linear-gradient(94.86deg, #e8cc8a 16.35%, #b89340 82.16%)',
          boxShadow: '0 4px 20px rgba(197,169,94,0.4)',
        },
        '&.Mui-disabled': {
          background: '#515357',
          color: 'rgba(255,255,255,0.3)',
        },
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
