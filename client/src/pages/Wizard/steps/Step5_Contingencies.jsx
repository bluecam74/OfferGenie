import { Box, Typography, Grid, FormControlLabel, Switch } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import FormField from '../../../components/common/FormField';

const switchSx = {
  '& .MuiSwitch-switchBase.Mui-checked': { color: '#c5a95e' },
  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: '#c5a95e' },
};

export default function Step5_Contingencies({ data, onNext }) {
  const { register, handleSubmit, control, watch } = useForm({
    defaultValues: {
      inspectionContingency: true,
      loanContingency: true,
      appraisalContingency: true,
      inspectionDays: 17,
      sellerDisclosureDays: 7,
      titleReviewDays: 5,
      ...data,
    },
  });

  const showInspectionDays = watch('inspectionContingency');

  return (
    <Box component="form" onSubmit={handleSubmit(onNext)} id="step-form">
      <Typography variant="h6" sx={{ color: 'white', mb: 0.5 }}>Contingencies</Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', mb: 3 }}>
        Which contingencies apply to this offer?
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <FormControlLabel
            label={<Typography sx={{ color: 'white', fontSize: '0.9rem' }}>Inspection Contingency</Typography>}
            control={
              <Controller name="inspectionContingency" control={control}
                render={({ field }) => <Switch {...field} checked={!!field.value} sx={switchSx} />}
              />
            }
          />
        </Grid>
        {showInspectionDays && (
          <Grid item xs={12} sm={6}>
            <FormField label="Inspection Period (Days)" type="number" {...register('inspectionDays')} />
          </Grid>
        )}
        <Grid item xs={12} sm={6}>
          <FormControlLabel
            label={<Typography sx={{ color: 'white', fontSize: '0.9rem' }}>Loan Contingency</Typography>}
            control={
              <Controller name="loanContingency" control={control}
                render={({ field }) => <Switch {...field} checked={!!field.value} sx={switchSx} />}
              />
            }
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControlLabel
            label={<Typography sx={{ color: 'white', fontSize: '0.9rem' }}>Appraisal Contingency</Typography>}
            control={
              <Controller name="appraisalContingency" control={control}
                render={({ field }) => <Switch {...field} checked={!!field.value} sx={switchSx} />}
              />
            }
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField label="Seller Disclosures Due (Days)" type="number" {...register('sellerDisclosureDays')} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField label="Title Review Period (Days)" type="number" {...register('titleReviewDays')} />
        </Grid>
      </Grid>
    </Box>
  );
}
