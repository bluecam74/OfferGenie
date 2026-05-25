import { Box, Typography, Grid, FormControlLabel, Switch } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import FormField from '../../../components/common/FormField';

const APPLIANCES = [
  { key: 'includesStove', label: 'Stove / Range' },
  { key: 'includesRefrigerator', label: 'Refrigerator' },
  { key: 'includesDishwasher', label: 'Dishwasher' },
  { key: 'includesWasher', label: 'Washer' },
  { key: 'includesDryer', label: 'Dryer' },
];

const switchSx = {
  '& .MuiSwitch-switchBase.Mui-checked': { color: '#c5a95e' },
  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: '#c5a95e' },
};

export default function Step6_Inclusions({ data, onNext }) {
  const { register, handleSubmit, control } = useForm({ defaultValues: data });

  return (
    <Box component="form" onSubmit={handleSubmit(onNext)} id="step-form">
      <Typography variant="h6" sx={{ color: 'white', mb: 0.5 }}>Inclusions & Exclusions</Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', mb: 3 }}>
        What items are included or excluded from the sale?
      </Typography>
      <Grid container spacing={1} sx={{ mb: 2 }}>
        {APPLIANCES.map(({ key, label }) => (
          <Grid item xs={12} sm={6} key={key}>
            <FormControlLabel
              label={<Typography sx={{ color: 'white', fontSize: '0.9rem' }}>{label}</Typography>}
              control={
                <Controller name={key} control={control}
                  render={({ field }) => <Switch {...field} checked={!!field.value} sx={switchSx} />}
                />
              }
            />
          </Grid>
        ))}
      </Grid>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <FormField
            label="Additional Inclusions (describe any other items)"
            multiline
            rows={3}
            {...register('additionalInclusions')}
          />
        </Grid>
        <Grid item xs={12}>
          <FormField
            label="Exclusions (items NOT included in sale)"
            multiline
            rows={3}
            {...register('exclusions')}
          />
        </Grid>
      </Grid>
    </Box>
  );
}
