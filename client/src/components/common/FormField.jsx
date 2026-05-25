import { forwardRef } from 'react';
import { TextField } from '@mui/material';

const FormField = forwardRef(function FormField({ sx, ...props }, ref) {
  return (
    <TextField
      fullWidth
      variant="outlined"
      inputRef={ref}
      sx={{
        '& .MuiOutlinedInput-root': {
          backgroundColor: '#212121',
          color: 'white',
          '& fieldset': { borderColor: '#c5a95e' },
          '&:hover fieldset': { borderColor: '#e9daba' },
          '&.Mui-focused fieldset': { borderColor: '#c5a95e' },
        },
        '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.6)' },
        '& .MuiInputLabel-root.Mui-focused': { color: '#c5a95e' },
        '& .MuiSelect-icon': { color: '#c5a95e' },
        '& input[type=number]::-webkit-inner-spin-button': { display: 'none' },
        '& input[type=number]::-webkit-outer-spin-button': { display: 'none' },
        '& input[type=number]': { MozAppearance: 'textfield' },
        ...sx,
      }}
      {...props}
    />
  );
});

export default FormField;
