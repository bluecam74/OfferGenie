import { useState } from 'react';
import { Box, Card, Typography, Tabs, Tab, Alert, CircularProgress } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setCredentials } from '../../redux/slices/authSlice';
import api from '../../services/api';
import FormField from '../../components/common/FormField';
import GradientButton from '../../components/common/GradientButton';

const loginSchema = yup.object({
  email: yup.string().email('Invalid email').required('Required'),
  password: yup.string().min(6, 'Min 6 characters').required('Required'),
});

const registerSchema = yup.object({
  name: yup.string().required('Required'),
  email: yup.string().email('Invalid email').required('Required'),
  password: yup.string().min(6, 'Min 6 characters').required('Required'),
});

export default function LoginPage() {
  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(tab === 0 ? loginSchema : registerSchema),
  });

  const handleTabChange = (_, val) => {
    setTab(val);
    reset();
    setError('');
  };

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    try {
      if (tab === 0) {
        const res = await api.post('/auth/login', data);
        dispatch(setCredentials(res.data));
      } else {
        await api.post('/auth/register', data);
        const res = await api.post('/auth/login', { email: data.email, password: data.password });
        dispatch(setCredentials(res.data));
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Is the server running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#111111',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Card
        sx={{
          width: '100%',
          maxWidth: 420,
          p: 4,
          background:
            'linear-gradient(#2D2E32, #2D2E32) padding-box, linear-gradient(124.17deg, #FFE5A1 1.28%, #262629 40.39%) border-box',
          border: '1px solid transparent',
          borderRadius: '13px',
          boxShadow: '1px 11px 26.6px 0px rgba(0,0,0,0.55)',
        }}
      >
        <Typography
          variant="h5"
          sx={{ color: '#c5a95e', fontWeight: 700, textAlign: 'center', mb: 0.5 }}
        >
          OfferGenie
        </Typography>
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.4)', textAlign: 'center', mb: 3 }}>
          California RPA Wizard
        </Typography>

        <Tabs
          value={tab}
          onChange={handleTabChange}
          sx={{
            mb: 3,
            '& .MuiTab-root': { color: 'rgba(255,255,255,0.5)', textTransform: 'none', fontWeight: 600 },
            '& .Mui-selected': { color: '#c5a95e' },
            '& .MuiTabs-indicator': { backgroundColor: '#c5a95e' },
          }}
        >
          <Tab label="Sign In" />
          <Tab label="Create Account" />
        </Tabs>

        {error && (
          <Alert severity="error" sx={{ mb: 2, bgcolor: 'rgba(211,47,47,0.15)', color: '#ef9090', border: '1px solid rgba(211,47,47,0.3)' }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {tab === 1 && (
            <FormField
              label="Full Name"
              {...register('name')}
              error={!!errors.name}
              helperText={errors.name?.message}
            />
          )}
          <FormField
            label="Email"
            type="email"
            {...register('email')}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          <FormField
            label="Password"
            type="password"
            {...register('password')}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
          <GradientButton type="submit" disabled={loading} sx={{ mt: 1 }}>
            {loading
              ? <CircularProgress size={20} sx={{ color: '#111' }} />
              : tab === 0 ? 'Sign In' : 'Create Account'}
          </GradientButton>
        </Box>
      </Card>
    </Box>
  );
}
