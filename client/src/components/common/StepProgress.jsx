import { Box, Stepper, Step, StepLabel } from '@mui/material';

const STEPS = [
  'Property', 'Buyer', 'Offer Terms', 'Financing',
  'Contingencies', 'Inclusions', 'Agent Info', 'Review',
];

export default function StepProgress({ currentStep }) {
  return (
    <Box sx={{ width: '100%', mb: 3 }}>
      <Stepper
        activeStep={currentStep - 1}
        alternativeLabel
        sx={{
          '& .MuiStepLabel-root .Mui-completed': { color: '#c5a95e' },
          '& .MuiStepLabel-root .Mui-active': { color: '#c5a95e' },
          '& .MuiStepLabel-label': { color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem' },
          '& .MuiStepLabel-label.Mui-active': { color: '#c5a95e' },
          '& .MuiStepLabel-label.Mui-completed': { color: 'rgba(255,255,255,0.6)' },
          '& .MuiStepConnector-line': { borderColor: '#313131' },
          '& .MuiStepConnector-root.Mui-active .MuiStepConnector-line': { borderColor: '#c5a95e' },
          '& .MuiStepConnector-root.Mui-completed .MuiStepConnector-line': { borderColor: '#c5a95e' },
        }}
      >
        {STEPS.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}
