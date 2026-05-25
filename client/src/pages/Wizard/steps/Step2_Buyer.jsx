import { Box, Typography, Grid, MenuItem } from '@mui/material';
import { useForm } from 'react-hook-form';
import FormField from '../../../components/common/FormField';

const VESTING_TYPES = ['Individual', 'Joint Tenants', 'Community Property', 'Trust', 'LLC/Corp'];

export default function Step2_Buyer({ data, onNext }) {
  const { register, handleSubmit } = useForm({ defaultValues: data });

  return (
    <Box component="form" onSubmit={handleSubmit(onNext)} id="step-form">
      <Typography variant="h6" sx={{ color: 'white', mb: 0.5 }}>Buyer Information</Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', mb: 3 }}>
        Who is purchasing this property?
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <FormField label="Buyer Full Name" {...register('buyerName')} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField label="Buyer Email" type="email" {...register('buyerEmail')} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField label="Buyer Phone" {...register('buyerPhone')} />
        </Grid>
        <Grid item xs={12}>
          <FormField
            select
            label="How Title Will Be Vested"
            defaultValue={data?.vestingType || ''}
            inputProps={register('vestingType')}
          >
            {VESTING_TYPES.map((t) => (
              <MenuItem key={t} value={t}>{t}</MenuItem>
            ))}
          </FormField>
        </Grid>
      </Grid>
    </Box>
  );
}
