import { Box, Typography, Divider, Paper, Button } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { useNavigate, useParams } from 'react-router-dom';

function InfoRow({ label, value }) {
  return (
    <Box sx={{ mb: 1 }}>
      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.35)', display: 'block' }}>
        {label}
      </Typography>
      <Typography variant="body2" sx={{ color: value ? 'white' : 'rgba(255,255,255,0.2)' }}>
        {value || '—'}
      </Typography>
    </Box>
  );
}

export default function Step7_AgentInfo({ data, onNext }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const agentInfo = data?.agentInfo;
  const hasAgentInfo = !!agentInfo?.agentName;

  // The wizard submits this step via a form submit event on #step-form.
  // We pass back the full existing data unchanged so no fields are wiped.
  const handleSubmit = (e) => {
    e.preventDefault();
    onNext(data);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} id="step-form">
      <Typography variant="h6" sx={{ color: 'white', mb: 0.5 }}>Agent &amp; Brokerage</Typography>
      <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.45)', mb: 3 }}>
        Agent and brokerage details are shared across all forms in this offer.
      </Typography>

      {!hasAgentInfo ? (
        <Paper
          elevation={0}
          sx={{
            background: 'rgba(197,169,94,0.07)',
            border: '1px solid rgba(197,169,94,0.25)',
            borderRadius: '10px',
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <InfoOutlinedIcon sx={{ color: '#c5a95e', fontSize: 22 }} />
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
              No agent info found. Please fill in Agent &amp; Brokerage on the Offer Packet page.
            </Typography>
          </Box>
          <Button
            variant="outlined"
            size="small"
            onClick={() => navigate(`/offers/${id}`)}
            sx={{
              color: '#c5a95e',
              borderColor: 'rgba(197,169,94,0.4)',
              textTransform: 'none',
              '&:hover': {
                borderColor: '#c5a95e',
                background: 'rgba(197,169,94,0.08)',
              },
            }}
          >
            Go to Offer Packet
          </Button>
        </Paper>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {/* Seller's Side */}
          <Paper
            elevation={0}
            sx={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: '10px',
              p: 2.5,
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: '#c5a95e', mb: 2, textTransform: 'uppercase', letterSpacing: 0.8, fontSize: '0.72rem' }}
            >
              Seller's Side
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
              <InfoRow label="Seller's Agent Name" value={agentInfo.sellerAgentName} />
              <InfoRow label="Seller's Agent DRE Lic #" value={agentInfo.sellerAgentDRELic} />
              <InfoRow label="Seller's Brokerage Name" value={agentInfo.sellerBrokerageName} />
              <InfoRow label="Seller's Brokerage DRE Lic #" value={agentInfo.sellerBrokerageDRELic} />
            </Box>
          </Paper>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.07)' }} />

          {/* Buyer's Side */}
          <Paper
            elevation={0}
            sx={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: '10px',
              p: 2.5,
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{ color: '#c5a95e', mb: 2, textTransform: 'uppercase', letterSpacing: 0.8, fontSize: '0.72rem' }}
            >
              Buyer's Side
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
              <InfoRow label="Agent Name" value={agentInfo.agentName} />
              <InfoRow label="Agent DRE Lic #" value={agentInfo.agentDRELic} />
              <InfoRow label="Brokerage Name" value={agentInfo.brokerageName} />
              <InfoRow label="Brokerage DRE Lic #" value={agentInfo.brokerageDRELic} />
            </Box>
          </Paper>

          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.3)', mt: 0.5 }}>
            To update these details, use the Agent &amp; Brokerage card on the Offer Packet page.
          </Typography>
        </Box>
      )}
    </Box>
  );
}
