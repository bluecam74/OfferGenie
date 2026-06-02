import { useState } from 'react';
import {
  Box, Typography, Grid, Chip, CircularProgress, Alert,
  IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Button,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api from '../../services/api';
import GradientButton from '../../components/common/GradientButton';
import { premiumBox } from '../../styles/premiumStyles';

export default function Dashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [offerToDelete, setOfferToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const { data: offers = [], isLoading, error } = useQuery({
    queryKey: ['offers'],
    queryFn: () => api.get('/offers').then((r) => r.data),
  });

  const handleNewOffer = async () => {
    try {
      const res = await api.post('/offers', { title: 'New Offer' });
      queryClient.invalidateQueries(['offers']);
      navigate(`/offers/${res.data.id}?openAgent=1`);
    } catch (err) {
      console.error('Failed to create offer', err);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!offerToDelete) return;
    setDeleting(true);
    try {
      await api.delete(`/offers/${offerToDelete.id}`);
      queryClient.invalidateQueries(['offers']);
      setOfferToDelete(null);
    } catch (err) {
      console.error('Failed to delete offer', err);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box>
      {/* Header row */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
            My Offers
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.4)', mt: 0.5 }}>
            California Residential Purchase Agreements
          </Typography>
        </Box>
        <GradientButton startIcon={<AddIcon />} onClick={handleNewOffer}>
          New Offer
        </GradientButton>
      </Box>

      {/* States */}
      {isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
          <CircularProgress sx={{ color: '#c5a95e' }} />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Could not load offers. Make sure the server is running on port 3000.
        </Alert>
      )}

      {!isLoading && !error && offers.length === 0 && (
        <Box sx={{ ...premiumBox, textAlign: 'center', py: 8 }}>
          <DescriptionOutlinedIcon sx={{ fontSize: 56, color: '#c5a95e', mb: 2, opacity: 0.5 }} />
          <Typography variant="h6" sx={{ color: 'white', mb: 1 }}>
            No offers yet
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.4)', mb: 3, maxWidth: 360, mx: 'auto' }}>
            Start by creating your first California RPA offer. The wizard will guide you through each section.
          </Typography>
          <GradientButton startIcon={<AddIcon />} onClick={handleNewOffer}>
            Create First Offer
          </GradientButton>
        </Box>
      )}

      {/* Delete confirmation dialog */}
      <Dialog
        open={!!offerToDelete}
        onClose={() => !deleting && setOfferToDelete(null)}
        PaperProps={{
          sx: {
            background: '#2D2E32',
            border: '1px solid rgba(197,169,94,0.25)',
            borderRadius: '13px',
            color: 'white',
          },
        }}
      >
        <DialogTitle sx={{ color: 'white', fontWeight: 700 }}>
          Delete Offer?
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65)' }}>
            This will permanently delete the offer for{' '}
            <strong style={{ color: 'white' }}>
              {offerToDelete?.data?.propertyAddress || 'this offer'}
            </strong>
            . This cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button
            onClick={() => setOfferToDelete(null)}
            disabled={deleting}
            sx={{ color: 'rgba(255,255,255,0.45)', textTransform: 'none', '&:hover': { color: 'white' } }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            disabled={deleting}
            color="error"
            variant="contained"
            sx={{ textTransform: 'none', fontWeight: 600 }}
          >
            {deleting ? <CircularProgress size={18} sx={{ color: 'white' }} /> : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>

      {!isLoading && offers.length > 0 && (
        <Grid container spacing={2}>
          {offers.map((offer) => (
            <Grid item xs={12} sm={6} lg={4} key={offer.id}>
              <Box
                onClick={() => navigate(`/offers/${offer.id}`)}
                sx={{
                  ...premiumBox,
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'transform 0.15s ease',
                  '&:hover': { transform: 'translateY(-2px)' },
                }}
              >
                <IconButton
                  size="small"
                  onClick={(e) => { e.stopPropagation(); setOfferToDelete(offer); }}
                  sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    color: 'rgba(255,255,255,0.25)',
                    '&:hover': { color: '#ef5350', background: 'rgba(211,47,47,0.1)' },
                  }}
                >
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1, pr: 4 }}>
                  <Typography
                    variant="subtitle1"
                    sx={{ color: 'white', fontWeight: 600, flex: 1, mr: 1, lineHeight: 1.3 }}
                  >
                    {offer.data?.propertyAddress || offer.title}
                  </Typography>
                  <Chip
                    label={offer.status === 'complete' ? 'Complete' : 'Draft'}
                    size="small"
                    sx={{
                      bgcolor: offer.status === 'complete'
                        ? 'rgba(74,165,100,0.18)'
                        : 'rgba(197,169,94,0.15)',
                      color: offer.status === 'complete' ? '#4aa564' : '#c5a95e',
                      fontSize: '0.68rem',
                      fontWeight: 600,
                      border: `1px solid ${offer.status === 'complete' ? 'rgba(74,165,100,0.3)' : 'rgba(197,169,94,0.25)'}`,
                    }}
                  />
                </Box>

                {offer.data?.city && (
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', mb: 1 }}>
                    {offer.data.city}{offer.data.zipCode ? `, CA ${offer.data.zipCode}` : ', CA'}
                  </Typography>
                )}

                {offer.data?.purchasePrice && (
                  <Typography variant="body2" sx={{ color: '#c5a95e', fontWeight: 600, mb: 1 }}>
                    ${Number(offer.data.purchasePrice).toLocaleString()}
                  </Typography>
                )}

                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.25)' }}>
                  Step {offer.current_step} of 8 &nbsp;·&nbsp; {new Date(offer.updated_at).toLocaleDateString()}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
