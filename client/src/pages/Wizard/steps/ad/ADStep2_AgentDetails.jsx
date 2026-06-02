import { Box, Typography, Grid, MenuItem } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import FormField from '../../../../components/common/FormField';

const sectionLabel = (text) => (
  <Typography
    variant="subtitle2"
    sx={{ color: '#c5a95e', mb: 1.5, mt: 2, textTransform: 'uppercase', letterSpacing: 0.8, fontSize: '0.75rem' }}
  >
    {text}
  </Typography>
);

export default function ADStep2_AgentBrokerage({ data, onNext }) {
  const { handleSubmit, control } = useForm({
    defaultValues: {
      sellerBrokerageFirmType: data?.sellerBrokerageFirmType || '',
      sellerAgentRole:         data?.sellerAgentRole         || '',
      buyerBrokerageFirmType:  data?.buyerBrokerageFirmType  || '',
      buyerAgentRole:          data?.buyerAgentRole          || '',
    },
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onNext)} id="ad-step-form">
      <Typography variant="h6" sx={{ color: 'white', mb: 0.5 }}>
        Agency Relationships
      </Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', mb: 3 }}>
        Confirm agency representation for both sides of the transaction.
      </Typography>

      {sectionLabel("Seller's Side")}
      <Grid container spacing={2} sx={{ mb: 1 }}>
        <Grid item xs={12} sm={6}>
          <Controller name="sellerBrokerageFirmType" control={control} render={({ field }) => (
            <FormField {...field} select label="Seller's Brokerage Firm represents">
              <MenuItem value="seller_only">The Seller exclusively</MenuItem>
              <MenuItem value="dual_agent">Both the Buyer and Seller (Dual Agent)</MenuItem>
            </FormField>
          )} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Controller name="sellerAgentRole" control={control} render={({ field }) => (
            <FormField {...field} select label="Seller's Agent is">
              <MenuItem value="sellers_agent">The Seller's Agent</MenuItem>
              <MenuItem value="dual_agent">Both the Buyer's and Seller's Agent (Dual Agent)</MenuItem>
            </FormField>
          )} />
        </Grid>
      </Grid>

      {sectionLabel("Buyer's Side")}
      <Grid container spacing={2} sx={{ mb: 1 }}>
        <Grid item xs={12} sm={6}>
          <Controller name="buyerBrokerageFirmType" control={control} render={({ field }) => (
            <FormField {...field} select label="Buyer's Brokerage Firm represents">
              <MenuItem value="buyer_only">The Buyer exclusively</MenuItem>
              <MenuItem value="dual_agent">Both the Buyer and Seller (Dual Agent)</MenuItem>
            </FormField>
          )} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <Controller name="buyerAgentRole" control={control} render={({ field }) => (
            <FormField {...field} select label="Buyer's Agent is">
              <MenuItem value="buyers_agent">The Buyer's Agent</MenuItem>
              <MenuItem value="dual_agent">Both the Buyer's and Seller's Agent (Dual Agent)</MenuItem>
            </FormField>
          )} />
        </Grid>
      </Grid>
    </Box>
  );
}
