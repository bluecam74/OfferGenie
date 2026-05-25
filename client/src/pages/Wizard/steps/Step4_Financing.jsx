import { Box, Typography, Grid, MenuItem } from '@mui/material';
import { useForm } from 'react-hook-form';
import FormField from '../../../components/common/FormField';

const FINANCE_TYPES = ['Conventional', 'FHA', 'VA', 'Seller Financing', 'Other'];

export default function Step4_Financing({ data, onNext }) {
  const { register, handleSubmit, watch } = useForm({ defaultValues: data });

  const financeType = watch('financeType', data?.financeType || '');

  return (
    <Box component="form" onSubmit={handleSubmit(onNext)} id="step-form">
      <Typography variant="h6" sx={{ color: 'white', mb: 0.5 }}>Financing</Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', mb: 3 }}>
        How is the buyer financing this purchase?
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <FormField
            select
            label="Finance Type"
            defaultValue={data?.financeType || ''}
            inputProps={register('financeType')}
          >
            {FINANCE_TYPES.map((t) => (
              <MenuItem key={t} value={t}>{t}</MenuItem>
            ))}
          </FormField>
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField label="Loan Amount ($)" type="number" {...register('loanAmount')} />
        </Grid>

        {financeType === 'Other' && (
          <Grid item xs={12}>
            <FormField
              label="Please describe the financing type"
              {...register('financeTypeOther')}
            />
          </Grid>
        )}

        <Grid item xs={12} sm={6}>
          <FormField label="Loan Contingency (Days)" type="number" defaultValue={21} {...register('loanContingencyDays')} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormField label="Appraisal Contingency (Days)" type="number" defaultValue={17} {...register('appraisalContingencyDays')} />
        </Grid>
      </Grid>
    </Box>
  );
}
