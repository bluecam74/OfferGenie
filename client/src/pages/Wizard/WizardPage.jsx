import { useState } from 'react';
import { Box, Button, CircularProgress, Alert, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api from '../../services/api';
import StepProgress from '../../components/common/StepProgress';
import GradientButton from '../../components/common/GradientButton';
import { premiumBox } from '../../styles/premiumStyles';
import Step1_Property from './steps/Step1_Property';
import Step2_Buyer from './steps/Step2_Buyer';
import Step3_OfferTerms from './steps/Step3_OfferTerms';
import Step4_Financing from './steps/Step4_Financing';
import Step5_Contingencies from './steps/Step5_Contingencies';
import Step6_Inclusions from './steps/Step6_Inclusions';
import Step7_AgentInfo from './steps/Step7_AgentInfo';
import Step8_Review from './steps/Step8_Review';

const STEP_COMPONENTS = [
  Step1_Property, Step2_Buyer, Step3_OfferTerms, Step4_Financing,
  Step5_Contingencies, Step6_Inclusions, Step7_AgentInfo, Step8_Review,
];

const STEP_LABELS = [
  'Property Details', 'Buyer Information', 'Offer Terms', 'Financing',
  'Contingencies', 'Inclusions & Exclusions', 'Agent Info', 'Review & Generate',
];

export default function WizardPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const { data: offer, isLoading } = useQuery({
    queryKey: ['offer', id],
    queryFn: () => api.get(`/offers/${id}`).then((r) => r.data),
  });

  const currentStep = offer?.current_step || 1;
  const maxVisitedStep = offer?.data?._maxStep || currentStep;
  const StepComponent = STEP_COMPONENTS[currentStep - 1];
  const isLastStep = currentStep === 8;

  const handleNext = async (stepData) => {
    setSaving(true);
    setError('');
    const nextStep = isLastStep ? 8 : currentStep + 1;
    try {
      await api.put(`/offers/${id}`, {
        data: { ...stepData, _maxStep: Math.max(maxVisitedStep, nextStep) },
        current_step: nextStep,
        status: isLastStep ? 'complete' : 'draft',
      });
      queryClient.invalidateQueries(['offer', id]);
      queryClient.invalidateQueries(['offers']);
      if (isLastStep) navigate(`/offers/${id}`);
    } catch {
      setError('Failed to save. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleBack = async () => {
    if (currentStep === 1) { navigate('/dashboard'); return; }
    await api.put(`/offers/${id}`, { current_step: currentStep - 1 });
    queryClient.invalidateQueries(['offer', id]);
  };

  const handleStepClick = async (stepNum) => {
    if (stepNum === currentStep) return;
    await api.put(`/offers/${id}`, { current_step: stepNum });
    queryClient.invalidateQueries(['offer', id]);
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
      <StepProgress currentStep={currentStep} maxVisitedStep={maxVisitedStep} onStepClick={handleStepClick} />

      {/* Step title */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.35)', mb: 0.25 }}>
          Step {currentStep} of 8
        </Typography>
        <Typography variant="h6" sx={{ color: '#c5a95e', fontWeight: 700 }}>
          {STEP_LABELS[currentStep - 1]}
        </Typography>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Box sx={{ ...premiumBox, maxWidth: 820, mx: 'auto' }}>
        {StepComponent && (
          <StepComponent
            data={offer?.data || {}}
            onNext={handleNext}
            offerId={id}
          />
        )}

        {/* Navigation — hidden on Step 8 (has its own Generate button) */}
        {!isLastStep && (
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3, pt: 2, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={handleBack}
              sx={{ color: 'rgba(255,255,255,0.45)', textTransform: 'none', '&:hover': { color: 'white' } }}
            >
              {currentStep === 1 ? 'Dashboard' : 'Back'}
            </Button>
            <GradientButton
              disabled={saving}
              onClick={() => document.getElementById('step-form')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))}
            >
              {saving
                ? <CircularProgress size={18} sx={{ color: '#111' }} />
                : currentStep === 7 ? 'Review Offer →' : 'Continue →'}
            </GradientButton>
          </Box>
        )}

        {/* Back button for review step */}
        {isLastStep && (
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3, pt: 2, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={handleBack}
              sx={{ color: 'rgba(255,255,255,0.45)', textTransform: 'none', '&:hover': { color: 'white' } }}
            >
              Back
            </Button>
            <GradientButton
              disabled={saving}
              onClick={() => handleNext(offer?.data || {})}
            >
              {saving ? <CircularProgress size={18} sx={{ color: '#111' }} /> : 'Confirm & Complete ✓'}
            </GradientButton>
          </Box>
        )}
      </Box>
    </Box>
  );
}
