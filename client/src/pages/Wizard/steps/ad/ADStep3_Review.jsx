import { useState } from 'react';
import { Box, Typography, Divider, CircularProgress } from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import GradientButton from '../../../../components/common/GradientButton';
import api from '../../../../services/api';

const SELLER_AGENT_LABELS = {
  sellerOnly: 'Seller Only',
  dualAgent: 'Both Buyer and Seller (Dual Agent)',
};

const BUYER_AGENT_LABELS = {
  buyerOnly: 'Buyer Only',
  dualAgent: 'Both Buyer and Seller (Dual Agent)',
};

function ReviewRow({ label, value }) {
  return (
    <Box sx={{ mb: 1.5 }}>
      <Typography
        variant="caption"
        sx={{ color: '#c5a95e', fontSize: '0.75rem', display: 'block', mb: 0.25 }}
      >
        {label}
      </Typography>
      <Typography variant="body2" sx={{ color: 'white' }}>
        {value || '—'}
      </Typography>
    </Box>
  );
}

export default function ADStep3_Review({ data, parentData, onNext, offerId }) {
  const [downloading, setDownloading] = useState(false);
  const [dlError, setDlError] = useState('');

  const handleDownloadPdf = async () => {
    setDownloading(true);
    setDlError('');
    try {
      const res = await api.post(`/offers/${offerId}/pdf`, { type: 'ad' }, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = `ad-${offerId}.pdf`;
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

  // The form submission just passes the existing data through unchanged
  const handleConfirm = (e) => {
    e.preventDefault();
    onNext({});
  };

  return (
    <Box component="form" onSubmit={handleConfirm} id="ad-step-form">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
        <Box>
          <Typography variant="h6" sx={{ color: 'white', mb: 0.5 }}>
            Review Agency Disclosure
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)' }}>
            Confirm all details before completing the Agency Disclosure form.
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

      {/* Property */}
      <Typography
        variant="subtitle2"
        sx={{
          color: '#c5a95e',
          mb: 1.5,
          textTransform: 'uppercase',
          letterSpacing: 0.8,
          fontSize: '0.75rem',
        }}
      >
        Property
      </Typography>
      <ReviewRow
        label="Property Address"
        value={parentData?.propertyAddress}
      />
      {parentData?.city && (
        <ReviewRow
          label="City / Zip"
          value={`${parentData.city}${parentData.zipCode ? `, CA ${parentData.zipCode}` : ', CA'}`}
        />
      )}
      <ReviewRow label="Buyer Name" value={parentData?.buyerName} />

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', my: 2 }} />

      {/* Agency Relationships */}
      <Typography
        variant="subtitle2"
        sx={{
          color: '#c5a95e',
          mb: 1.5,
          textTransform: 'uppercase',
          letterSpacing: 0.8,
          fontSize: '0.75rem',
        }}
      >
        Agency Relationships
      </Typography>
      <ReviewRow
        label="Seller's Listing Agent Represents"
        value={SELLER_AGENT_LABELS[data?.sellerAgentType]}
      />
      <ReviewRow
        label="Buyer's Agent Represents"
        value={BUYER_AGENT_LABELS[data?.buyerAgentType]}
      />

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', my: 2 }} />

      {/* Listing Side */}
      <Typography
        variant="subtitle2"
        sx={{
          color: '#c5a95e',
          mb: 1.5,
          textTransform: 'uppercase',
          letterSpacing: 0.8,
          fontSize: '0.75rem',
        }}
      >
        Listing Side
      </Typography>
      <ReviewRow label="Listing Agent Name" value={data?.listingAgentName} />
      <ReviewRow label="Listing Agent License #" value={data?.listingAgentLicense} />
      <ReviewRow label="Listing Brokerage" value={data?.listingBrokerName} />

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', my: 2 }} />

      {/* Buyer's Side */}
      <Typography
        variant="subtitle2"
        sx={{
          color: '#c5a95e',
          mb: 1.5,
          textTransform: 'uppercase',
          letterSpacing: 0.8,
          fontSize: '0.75rem',
        }}
      >
        Buyer's Side
      </Typography>
      <ReviewRow label="Buyer's Agent Name" value={data?.buyerAgentName} />
      <ReviewRow label="Buyer's Agent License #" value={data?.buyerAgentLicense} />
      <ReviewRow label="Buyer's Brokerage" value={data?.buyerBrokerName} />

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', my: 2 }} />

      {/* Seller */}
      <Typography
        variant="subtitle2"
        sx={{
          color: '#c5a95e',
          mb: 1.5,
          textTransform: 'uppercase',
          letterSpacing: 0.8,
          fontSize: '0.75rem',
        }}
      >
        Seller
      </Typography>
      <ReviewRow label="Seller's Name" value={data?.sellerName} />
    </Box>
  );
}
