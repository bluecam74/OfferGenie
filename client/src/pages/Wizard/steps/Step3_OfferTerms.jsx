import { Box, Typography, Grid } from '@mui/material';
import { useForm } from 'react-hook-form';
import FormField from '../../../components/common/FormField';

export default function Step3_OfferTerms({ data, onNext }) {
  const { register, handleSubmit } = useForm({ defaultValues: data });

  return (
    <Box component="form" onSubmit={handleSubmit(onNext)} id="step-form">
      <Typography variant="h6" sx={{ color: 'white', mb: 0.5 }}>Offer Terms</Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', mb: 3 }}>
        What are the financial terms of this offer?
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <FormField label="Purchase Price ($)" type="number" {...register('purchasePrice')} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField label="Initial Deposit / EMD ($)" type="number" {...register('depositAmount')} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <FormField label="Deposit Due (Days)" type="number" defaultValue={3} {...register('depositDueDays')} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <FormField label="Down Payment ($)" type="number" {...register('downPaymentAmount')} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <FormField label="Close of Escrow (Days)" type="number" defaultValue={30} {...register('closeOfEscrowDays')} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField
            label="Close of Escrow Date"
            type="date"
            InputLabelProps={{ shrink: true }}
            {...register('closeOfEscrowDate')}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
