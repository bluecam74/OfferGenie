import { useEffect, useState } from 'react';
import {
  Box, Typography, Grid, Chip, CircularProgress, Alert,
  IconButton, Dialog, DialogTitle, DialogContent, DialogActions,
  Button, Tooltip,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import GradientButton from '../../components/common/GradientButton';
import FormField from '../../components/common/FormField';
import { premiumBox } from '../../styles/premiumStyles';

function statusChip(status, currentStep) {
  if (status === 'complete') {
    return { label: 'Complete', bgColor: 'rgba(74,165,100,0.18)', color: '#4aa564', borderColor: 'rgba(74,165,100,0.3)' };
  }
  if (currentStep > 1) {
    return { label: 'In Progress', bgColor: 'rgba(197,169,94,0.15)', color: '#c5a95e', borderColor: 'rgba(197,169,94,0.25)' };
  }
  return { label: 'Not Started', bgColor: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.4)', borderColor: 'rgba(255,255,255,0.12)' };
}

const sectionLabel = (text) => (
  <Typography
    variant="subtitle2"
    sx={{ color: '#c5a95e', mb: 1.5, mt: 2, textTransform: 'uppercase', letterSpacing: 0.8, fontSize: '0.75rem' }}
  >
    {text}
  </Typography>
);

function AgentBrokerageDialog({ open, onClose, offer, offerId }) {
  const queryClient = useQueryClient();
  const user = useSelector((state) => state.auth.user);
  const agentInfo = offer?.data?.agentInfo || {};

  const { register, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues: {
      sellerBrokerageName:   agentInfo.sellerBrokerageName   || '',
      sellerBrokerageDRELic: agentInfo.sellerBrokerageDRELic || '',
      sellerAgentName:       agentInfo.sellerAgentName       || '',
      sellerAgentDRELic:     agentInfo.sellerAgentDRELic     || '',
      brokerageName:         agentInfo.brokerageName         || offer?.data?.buyerBrokerName   || '',
      brokerageDRELic:       agentInfo.brokerageDRELic       || '',
      agentName:             agentInfo.agentName             || offer?.data?.buyerAgentName    || user?.agentName    || '',
      agentDRELic:           agentInfo.agentDRELic           || offer?.data?.buyerAgentLicense || user?.agentLicense || '',
    },
  });

  const [saveError, setSaveError] = useState('');

  const onSubmit = async (values) => {
    setSaveError('');
    try {
      await api.put(`/offers/${offerId}`, {
        data: { ...offer.data, agentInfo: values },
      });
      queryClient.invalidateQueries(['offer', offerId]);
      queryClient.invalidateQueries(['offers']);
      onClose();
    } catch {
      setSaveError('Failed to save. Please try again.');
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          background: '#2D2E32',
          border: '1px solid rgba(197,169,94,0.25)',
          borderRadius: '13px',
          color: 'white',
        },
      }}
    >
      <DialogTitle sx={{ color: 'white', fontWeight: 700, pb: 0 }}>
        Agent &amp; Brokerage
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        {saveError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {saveError}
          </Alert>
        )}

        <Box component="form" id="agent-brokerage-form" onSubmit={handleSubmit(onSubmit)}>
          {sectionLabel("Seller's Side")}
          <Grid container spacing={2} sx={{ mb: 1 }}>
            <Grid item xs={12} sm={7}>
              <FormField label="Seller's Brokerage Name" {...register('sellerBrokerageName')} />
            </Grid>
            <Grid item xs={12} sm={5}>
              <FormField label="Seller's Brokerage DRE Lic #" {...register('sellerBrokerageDRELic')} />
            </Grid>
          </Grid>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} sm={7}>
              <FormField label="Seller's Agent Name" {...register('sellerAgentName')} />
            </Grid>
            <Grid item xs={12} sm={5}>
              <FormField label="Seller's Agent DRE Lic #" {...register('sellerAgentDRELic')} />
            </Grid>
          </Grid>

          {sectionLabel("Buyer's Side (Our Side)")}
          <Grid container spacing={2} sx={{ mb: 1 }}>
            <Grid item xs={12} sm={7}>
              <FormField label="Brokerage Name" {...register('brokerageName')} />
            </Grid>
            <Grid item xs={12} sm={5}>
              <FormField label="Brokerage DRE Lic #" {...register('brokerageDRELic')} />
            </Grid>
          </Grid>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={7}>
              <FormField label="Agent Name" {...register('agentName')} />
            </Grid>
            <Grid item xs={12} sm={5}>
              <FormField label="Agent DRE Lic #" {...register('agentDRELic')} />
            </Grid>
          </Grid>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <Button
          onClick={onClose}
          sx={{ color: 'rgba(255,255,255,0.45)', textTransform: 'none', '&:hover': { color: 'white' } }}
        >
          Cancel
        </Button>
        <GradientButton
          disabled={isSubmitting}
          onClick={() =>
            document
              .getElementById('agent-brokerage-form')
              ?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
          }
        >
          {isSubmitting ? <CircularProgress size={18} sx={{ color: '#111' }} /> : 'Save'}
        </GradientButton>
      </DialogActions>
    </Dialog>
  );
}

export default function OfferPacketPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState('');
  const [agentDialogOpen, setAgentDialogOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('openAgent') === '1') {
      setAgentDialogOpen(true);
      params.delete('openAgent');
      navigate({ pathname: location.pathname, search: params.toString() ? `?${params.toString()}` : '' }, { replace: true });
    }
  }, [location.pathname, location.search, navigate]);

  const { data: offer, isLoading, error } = useQuery({
    queryKey: ['offer', id],
    queryFn: () => api.get(`/offers/${id}`).then((r) => r.data),
  });

  const handleGeneratePacket = async () => {
    setGenerating(true);
    setGenError('');
    try {
      const response = await api.post(
        `/offers/${id}/pdf`,
        { type: 'packet' },
        { responseType: 'blob' },
      );
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `offer-packet-${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch {
      setGenError('Failed to generate packet. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress sx={{ color: '#c5a95e' }} />
      </Box>
    );
  }

  if (error || !offer) {
    return (
      <Alert severity="error" sx={{ mt: 4 }}>
        Could not load offer. Make sure the server is running.
      </Alert>
    );
  }

  const title = offer.data?.propertyAddress || offer.title || 'Untitled Offer';
  const subtitle =
    offer.data?.city
      ? `${offer.data.city}, CA${offer.data?.zipCode ? ` ${offer.data.zipCode}` : ''}`
      : null;

  // RPA status
  const rpaStatus = offer.status === 'complete' ? 'complete' : null;
  const rpaCurrentStep = offer.current_step || 1;
  const rpaChip = statusChip(rpaStatus, rpaCurrentStep);

  // AD status
  const adForm = offer.data?.adForm;
  const adStatus = adForm?.status === 'complete' ? 'complete' : null;
  const adCurrentStep = adForm?.currentStep || 1;
  const adChip = statusChip(adStatus, adCurrentStep);
  const adButtonLabel = adCurrentStep > 1 || adStatus === 'complete' ? 'Edit AD' : 'Start AD';

  // Agent & Brokerage status
  const agentInfo = offer.data?.agentInfo;
  const agentComplete = !!agentInfo?.agentName;
  const agentChip = agentComplete
    ? { label: 'Complete', bgColor: 'rgba(74,165,100,0.18)', color: '#4aa564', borderColor: 'rgba(74,165,100,0.3)' }
    : { label: 'Pending', bgColor: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.4)', borderColor: 'rgba(255,255,255,0.12)' };

  const agentMissing = !agentComplete;
  const agentMissingTooltip = 'Fill in Agent & Brokerage info first';

  const packetDisabled =
    (rpaCurrentStep === 1 && !adForm) || agentMissing;

  return (
    <Box>
      {/* Header row */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
        <IconButton
          onClick={() => navigate('/dashboard')}
          sx={{ color: 'rgba(255,255,255,0.5)', '&:hover': { color: 'white' } }}
          size="small"
        >
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
          {title}
        </Typography>
      </Box>

      {subtitle && (
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.4)', ml: 5.5, mb: 3 }}>
          {subtitle}
        </Typography>
      )}
      {!subtitle && <Box sx={{ mb: 3 }} />}

      {genError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {genError}
        </Alert>
      )}

      {/* Form cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {/* RPA Card */}
        <Grid item xs={12} sm={6}>
          <Box sx={{ ...premiumBox, height: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
              <DescriptionOutlinedIcon sx={{ color: '#c5a95e', fontSize: 32, mt: 0.25 }} />
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 700, lineHeight: 1.3 }}>
                  Residential Purchase Agreement
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem' }}>
                  C.A.R. Form RPA
                </Typography>
              </Box>
              <Chip
                label={rpaChip.label}
                size="small"
                sx={{
                  bgcolor: rpaChip.bgColor,
                  color: rpaChip.color,
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  border: `1px solid ${rpaChip.borderColor}`,
                }}
              />
            </Box>

            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.35)' }}>
              Step {rpaCurrentStep} of 8
            </Typography>

            <Box sx={{ mt: 'auto' }}>
              <Tooltip title={agentMissing ? agentMissingTooltip : ''} arrow>
                <span>
                  <GradientButton
                    fullWidth
                    disabled={agentMissing}
                    onClick={() => navigate(`/wizard/${id}`)}
                  >
                    Edit RPA
                  </GradientButton>
                </span>
              </Tooltip>
            </Box>
          </Box>
        </Grid>

        {/* AD Card */}
        <Grid item xs={12} sm={6}>
          <Box sx={{ ...premiumBox, height: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
              <AssignmentOutlinedIcon sx={{ color: '#c5a95e', fontSize: 32, mt: 0.25 }} />
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 700, lineHeight: 1.3 }}>
                  Agency Disclosure
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem' }}>
                  C.A.R. Form AD
                </Typography>
              </Box>
              <Chip
                label={adChip.label}
                size="small"
                sx={{
                  bgcolor: adChip.bgColor,
                  color: adChip.color,
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  border: `1px solid ${adChip.borderColor}`,
                }}
              />
            </Box>

            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.35)' }}>
              {adCurrentStep > 1 || adStatus === 'complete'
                ? `Step ${adCurrentStep} of 3`
                : 'Not yet started'}
            </Typography>

            <Box sx={{ mt: 'auto' }}>
              <Tooltip title={agentMissing ? agentMissingTooltip : ''} arrow>
                <span>
                  <GradientButton
                    fullWidth
                    disabled={agentMissing}
                    onClick={() => navigate(`/wizard/${id}/ad`)}
                  >
                    {adButtonLabel}
                  </GradientButton>
                </span>
              </Tooltip>
            </Box>
          </Box>
        </Grid>

        {/* Agent & Brokerage Card */}
        <Grid item xs={12} sm={6}>
          <Box sx={{ ...premiumBox, height: '100%', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
              <PeopleAltOutlinedIcon sx={{ color: '#c5a95e', fontSize: 32, mt: 0.25 }} />
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 700, lineHeight: 1.3 }}>
                  Agent &amp; Brokerage
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem' }}>
                  Shared across all forms
                </Typography>
              </Box>
              <Chip
                label={agentChip.label}
                size="small"
                sx={{
                  bgcolor: agentChip.bgColor,
                  color: agentChip.color,
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  border: `1px solid ${agentChip.borderColor}`,
                }}
              />
            </Box>

            {agentComplete ? (
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.35)' }}>
                {agentInfo.agentName}
                {agentInfo.brokerageName ? ` · ${agentInfo.brokerageName}` : ''}
              </Typography>
            ) : (
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.35)' }}>
                Agent name and brokerage not yet entered
              </Typography>
            )}

            <Box sx={{ mt: 'auto' }}>
              <GradientButton
                fullWidth
                onClick={() => setAgentDialogOpen(true)}
              >
                Edit
              </GradientButton>
            </Box>
          </Box>
        </Grid>
      </Grid>

      {/* Generate Packet */}
      <Box sx={{ ...premiumBox }}>
        <Typography variant="subtitle2" sx={{ color: 'rgba(255,255,255,0.55)', mb: 2, fontSize: '0.8rem' }}>
          Generate a combined PDF packet containing all completed forms for this offer.
        </Typography>
        <Tooltip title={agentMissing ? agentMissingTooltip : ''} arrow>
          <span>
            <GradientButton
              fullWidth
              disabled={packetDisabled || generating}
              onClick={handleGeneratePacket}
              sx={{ py: 1.5, fontSize: '1rem' }}
            >
              {generating
                ? <CircularProgress size={20} sx={{ color: '#111' }} />
                : 'Generate Packet'}
            </GradientButton>
          </span>
        </Tooltip>
      </Box>

      {/* Agent & Brokerage Dialog */}
      {offer && (
        <AgentBrokerageDialog
          open={agentDialogOpen}
          onClose={() => setAgentDialogOpen(false)}
          offer={offer}
          offerId={id}
        />
      )}
    </Box>
  );
}
