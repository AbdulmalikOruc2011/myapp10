import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Box, Typography, TextField, Button, Alert } from '@mui/material';
const SignUp = () => {
  const { registerUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, setError, clearErrors } = useForm();
  const onSubmit = (data) => {
    const success = registerUser(data);
    if (success) {
      navigate('/signin');
    } else {
      setError('authError', { type: 'manual', message: 'User already exists!' });
    }
  };
  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8, p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: 3, borderRadius: 2, bgcolor: 'background.paper' }}>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>Sign Up</Typography>
        {errors.authError && <Alert severity="error" sx={{ width: '100%', mb: 2 }}>{errors.authError.message}</Alert>}
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ width: '100%' }}>
          <TextField margin="normal" fullWidth label="Name" type="text" {...register('name', { required: 'Name is required' })} error={!!errors.name} helperText={errors.name?.message} />
          <TextField margin="normal" fullWidth label="Email Address" type="email" {...register('email', { required: 'Email is required' })} error={!!errors.email} helperText={errors.email?.message} onChange={() => clearErrors('authError')} />
          <TextField margin="normal" fullWidth label="Password" type="password" {...register('password', { required: 'Password is required' })} error={!!errors.password} helperText={errors.password?.message} />
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2, height: '45px', bgcolor: '#2c3e50', fontWeight: 700, textTransform: 'none', fontSize: '16px', '&:hover': { bgcolor: '#1a252f' } }}>Register</Button>
          <Typography variant="body2" align="center" sx={{ fontWeight: 600, mt: 1 }}>
            Already have an account? <Link to="/signin" style={{ textDecoration: 'none', color: '#3498db', fontWeight: 800 }}>Log In</Link>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};
export default SignUp;