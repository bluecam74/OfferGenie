import { Box, Typography, Grid } from '@mui/material';
import { useForm } from 'react-hook-form';
import FormField from '../../../../components/common/FormField';

export default function ADStep1_Buyers({ data, parentData, onNext }) {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      buyer1Name: data?.buyer1Name || parentData?.buyerName || '',
      buyer2Name: data?.buyer2Name || '',
    },
  });

  return (
    <Box component="form" onSubmit={handleSubmit(onNext)} id="ad-step-form">
      <Typography variant="h6" sx={{ color: 'white', mb: 0.5 }}>
        Buyer Information
      </Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', mb: 3 }}>
        Enter the names of all buyers acknowledging this disclosure.
      </Typography>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <FormField
            label="Buyer 1 Name"
            {...register('buyer1Name')}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField
            label="Buyer 2 Name (if applicable)"
            {...register('buyer2Name')}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
