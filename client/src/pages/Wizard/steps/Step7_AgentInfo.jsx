import { Box, Typography, Grid, Divider } from '@mui/material';
import { useForm } from 'react-hook-form';
import FormField from '../../../components/common/FormField';

export default function Step7_AgentInfo({ data, onNext }) {
  const { register, handleSubmit } = useForm({ defaultValues: data });

  return (
    <Box component="form" onSubmit={handleSubmit(onNext)} id="step-form">
      <Typography variant="h6" sx={{ color: 'white', mb: 0.5 }}>Agent & Broker Information</Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', mb: 3 }}>
        Provide details for both sides of the transaction.
      </Typography>

      <Typography variant="subtitle2" sx={{ color: '#c5a95e', mb: 1.5, textTransform: 'uppercase', letterSpacing: 0.8, fontSize: '0.75rem' }}>
        Buyer's Agent
      </Typography>
      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={12} sm={6}>
          <FormField label="Buyer's Agent Name" {...register('buyerAgentName')} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField label="DRE License Number" {...register('buyerAgentLicense')} />
        </Grid>
        <Grid item xs={12}>
          <FormField label="Buyer's Broker Name" {...register('buyerBrokerName')} />
        </Grid>
      </Grid>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', my: 2 }} />

      <Typography variant="subtitle2" sx={{ color: '#c5a95e', mb: 1.5, textTransform: 'uppercase', letterSpacing: 0.8, fontSize: '0.75rem' }}>
        Listing Agent
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <FormField label="Listing Agent Name" {...register('listingAgentName')} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField label="DRE License Number" {...register('listingAgentLicense')} />
        </Grid>
        <Grid item xs={12}>
          <FormField label="Listing Broker Name" {...register('listingBrokerName')} />
        </Grid>
      </Grid>
    </Box>
  );
}
