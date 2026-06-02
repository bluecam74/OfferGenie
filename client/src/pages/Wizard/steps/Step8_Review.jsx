import { useState } from 'react';
import { Box, Typography, Grid, Divider, CircularProgress } from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import GradientButton from '../../../components/common/GradientButton';
import api from '../../../services/api';

function Section({ title, children }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="caption" sx={{ color: '#c5a95e', textTransform: 'uppercase', letterSpacing: 1.5, fontWeight: 700 }}>
        {title}
      </Typography>
      <Grid container spacing={1.5} sx={{ mt: 0.5 }}>
        {children}
      </Grid>
      <Divider sx={{ mt: 2, borderColor: 'rgba(255,255,255,0.07)' }} />
    </Box>
  );
}

function Field({ label, value }) {
  return (
    <Grid item xs={12} sm={6}>
      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.35)', display: 'block' }}>
        {label}
      </Typography>
      <Typography variant="body2" sx={{ color: value ? 'white' : 'rgba(255,255,255,0.2)' }}>
        {value || '—'}
      </Typography>
    </Grid>
  );
}

const currency = (v) => (v ? `$${Number(v).toLocaleString()}` : null);
const days = (v) => (v ? `${v} days` : null);
const bool = (v) => (v ? 'Yes' : 'No');

export default function Step8_Review({ data, offerId }) {
  const [downloading, setDownloading] = useState(false);
  const [dlError, setDlError] = useState('');

  const handleDownloadPdf = async () => {
    setDownloading(true);
    setDlError('');
    try {
      const res = await api.post(`/offers/${offerId}/pdf`, { type: 'rpa' }, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = `RPA-offer-${offerId}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      setDlError('PDF generation failed. Make sure the server is running.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
        <Box>
          <Typography variant="h6" sx={{ color: 'white', mb: 0.5 }}>Review Your Offer</Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)' }}>
            Review all details before generating your PDF.
          </Typography>
        </Box>
        <GradientButton
          startIcon={downloading ? <CircularProgress size={16} sx={{ color: '#111' }} /> : <PictureAsPdfIcon />}
          onClick={handleDownloadPdf}
          disabled={downloading}
        >
          {downloading ? 'Generating…' : 'Generate PDF'}
        </GradientButton>
      </Box>

      {dlError && (
        <Typography variant="caption" sx={{ color: '#ef5350', display: 'block', mb: 2 }}>{dlError}</Typography>
      )}

      <Section title="Property">
        <Field label="Address" value={data.propertyAddress} />
        <Field label="City" value={data.city} />
        <Field label="Zip Code" value={data.zipCode} />
        <Field label="County" value={data.county} />
        <Field label="APN" value={data.apn} />
        <Field label="Property Type" value={data.propertyType} />
      </Section>

      <Section title="Buyer">
        <Field label="Name" value={data.buyerName} />
        <Field label="Email" value={data.buyerEmail} />
        <Field label="Phone" value={data.buyerPhone} />
        <Field label="Vesting" value={data.vestingType} />
      </Section>

      <Section title="Offer Terms">
        <Field label="Purchase Price" value={currency(data.purchasePrice)} />
        <Field label="Down Payment" value={currency(data.downPaymentAmount)} />
        <Field label="Initial Deposit (EMD)" value={currency(data.depositAmount)} />
        <Field label="Deposit Due" value={days(data.depositDueDays)} />
        <Field label="Close of Escrow" value={days(data.closeOfEscrowDays)} />
        <Field label="COE Date" value={data.closeOfEscrowDate} />
      </Section>

      <Section title="Financing">
        <Field label="Finance Type" value={data.financeType} />
        <Field label="Loan Amount" value={currency(data.loanAmount)} />
        <Field label="Loan Contingency" value={days(data.loanContingencyDays)} />
        <Field label="Appraisal Contingency" value={days(data.appraisalContingencyDays)} />
      </Section>

      <Section title="Contingencies">
        <Field label="Inspection" value={data.inspectionContingency !== undefined ? bool(data.inspectionContingency) : null} />
        <Field label="Inspection Period" value={days(data.inspectionDays)} />
        <Field label="Loan Contingency" value={data.loanContingency !== undefined ? bool(data.loanContingency) : null} />
        <Field label="Appraisal Contingency" value={data.appraisalContingency !== undefined ? bool(data.appraisalContingency) : null} />
        <Field label="Seller Disclosures Due" value={days(data.sellerDisclosureDays)} />
        <Field label="Title Review" value={days(data.titleReviewDays)} />
      </Section>

      <Section title="Agent & Broker">
        <Field label="Buyer's Agent" value={data.agentInfo?.agentName} />
        <Field label="Buyer's Agent DRE Lic #" value={data.agentInfo?.agentDRELic} />
        <Field label="Buyer's Brokerage" value={data.agentInfo?.brokerageName} />
        <Field label="Brokerage DRE Lic #" value={data.agentInfo?.brokerageDRELic} />
        <Field label="Listing Agent" value={data.agentInfo?.sellerAgentName} />
        <Field label="Listing Agent DRE Lic #" value={data.agentInfo?.sellerAgentDRELic} />
        <Field label="Listing Brokerage" value={data.agentInfo?.sellerBrokerageName} />
        <Field label="Listing Brokerage DRE Lic #" value={data.agentInfo?.sellerBrokerageDRELic} />
      </Section>
    </Box>
  );
}
