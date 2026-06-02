import { useState } from 'react';
import {
  Box, Button, CircularProgress, Alert, Typography,
  Stepper, Step, StepLabel,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api from '../../services/api';
import GradientButton from '../../components/common/GradientButton';
import { premiumBox } from '../../styles/premiumStyles';
import ADStep1_Agency from './steps/ad/ADStep1_Agency';
import ADStep2_AgentDetails from './steps/ad/ADStep2_AgentDetails';
import ADStep3_Review from './steps/ad/ADStep3_Review';

const AD_STEPS = ['Buyer Info', 'Agent & Brokerage', 'Review'];

const AD_STEP_COMPONENTS = [ADStep1_Agency, ADStep2_AgentDetails, ADStep3_Review];

export default function ADWizardPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const { data: offer, isLoading } = useQuery({
    queryKey: ['offer', id],
    queryFn: () => api.get(`/offers/${id}`).then((r) => r.data),
  });

  const adCurrentStep = offer?.data?.adForm?.currentStep || 1;
  const isLastStep = adCurrentStep === 3;
  const StepComponent = AD_STEP_COMPONENTS[adCurrentStep - 1];

  const handleNext = async (stepData) => {
    setSaving(true);
    setError('');
    try {
      await api.put(`/offers/${id}`, {
        data: {
          adForm: {
            ...offer.data.adForm,
            ...stepData,
            currentStep: isLastStep ? 3 : adCurrentStep + 1,
            status: isLastStep ? 'complete' : 'draft',
          },
        },
      });
      queryClient.invalidateQueries(['offer', id]);
      queryClient.invalidateQueries(['offers']);
      if (isLastStep) {
        navigate(`/offers/${id}`);
      }
    } catch {
      setError('Failed to save. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleBack = async () => {
    if (adCurrentStep === 1) {
      navigate(`/offers/${id}`);
      return;
    }
    setSaving(true);
    setError('');
    try {
      await api.put(`/offers/${id}`, {
        data: {
          adForm: {
            ...offer.data.adForm,
            currentStep: adCurrentStep - 1,
          },
        },
      });
      queryClient.invalidateQueries(['offer', id]);
    } catch {
      setError('Failed to navigate back. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress sx={{ color: '#c5a95e' }} />
      </Box>
    );
  }

  return (
    <Box>
      {/* AD Stepper */}
      <Box sx={{ width: '100%', mb: 3 }}>
        <Stepper
          activeStep={adCurrentStep - 1}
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
          {AD_STEPS.map((label, index) => (
            <Step key={label} completed={index + 1 < adCurrentStep}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>

      {/* Step title */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.35)', mb: 0.25 }}>
          Step {adCurrentStep} of 3
        </Typography>
        <Typography variant="h6" sx={{ color: '#c5a95e', fontWeight: 700 }}>
          {AD_STEPS[adCurrentStep - 1]}
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box sx={{ ...premiumBox, maxWidth: 820, mx: 'auto' }}>
        {StepComponent && (
          <StepComponent
            data={offer?.data?.adForm || {}}
            parentData={offer?.data || {}}
            onNext={handleNext}
            offerId={id}
          />
        )}

        {/* Navigation */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            mt: 3,
            pt: 2,
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            disabled={saving}
            sx={{ color: 'rgba(255,255,255,0.45)', textTransform: 'none', '&:hover': { color: 'white' } }}
          >
            {adCurrentStep === 1 ? 'Back to Offer' : 'Back'}
          </Button>

          <GradientButton
            disabled={saving}
            onClick={() =>
              document
                .getElementById('ad-step-form')
                ?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
            }
          >
            {saving
              ? <CircularProgress size={18} sx={{ color: '#111' }} />
              : isLastStep ? 'Confirm & Complete' : 'Continue →'}
          </GradientButton>
        </Box>
      </Box>
    </Box>
  );
}
