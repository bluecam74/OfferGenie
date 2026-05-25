import { Box, Typography, Grid, MenuItem } from '@mui/material';
import { useForm } from 'react-hook-form';
import FormField from '../../../components/common/FormField';

const PROPERTY_TYPES = ['Single Family', 'Condo/Townhouse', 'Multi-Unit', 'Mobile Home', 'Other'];

export default function Step1_Property({ data, onNext }) {
  const { register, handleSubmit } = useForm({ defaultValues: data });

  return (
    <Box component="form" onSubmit={handleSubmit(onNext)} id="step-form">
      <Typography variant="h6" sx={{ color: 'white', mb: 0.5 }}>Property Details</Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', mb: 3 }}>
        Enter the property address and basic details from the listing.
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <FormField label="Property Address (Street)" {...register('propertyAddress')} />
        </Grid>
        <Grid item xs={12} sm={5}>
          <FormField label="City" {...register('city')} />
        </Grid>
        <Grid item xs={12} sm={4}>
          <FormField label="Zip Code" {...register('zipCode')} />
        </Grid>
        <Grid item xs={12} sm={3}>
          <FormField label="County" {...register('county')} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField label="APN (Assessor's Parcel Number)" {...register('apn')} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField
            select
            label="Property Type"
            defaultValue={data?.propertyType || ''}
            inputProps={register('propertyType')}
          >
            {PROPERTY_TYPES.map((t) => (
              <MenuItem key={t} value={t}>{t}</MenuItem>
            ))}
          </FormField>
        </Grid>
      </Grid>
    </Box>
  );
}
