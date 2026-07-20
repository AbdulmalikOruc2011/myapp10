import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { BookContext } from '../context/BookContext.js';
import { useNavigate } from 'react-router-dom';
import { Container, Box, Typography, TextField, Button } from '@mui/material';
const AddBook = () => {
  const { addManualBook } = useContext(BookContext);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const onSubmit = (data) => {
    addManualBook(data);
    alert('Book added successfully to catalog!');
    navigate('/');
  };
  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 6, p: 4, boxShadow: 3, borderRadius: 2, bgcolor: 'background.paper' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }} align="center">Add Custom Book</Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField margin="normal" fullWidth label="Book Title" {...register('title', { required: 'Title is required' })} error={!!errors.title} helperText={errors.title?.message} />
          <TextField margin="normal" fullWidth label="Author Name" {...register('author', { required: 'Author is required' })} error={!!errors.author} helperText={errors.author?.message} />
          <TextField margin="normal" fullWidth label="Genre" {...register('genre', { required: 'Genre is required' })} error={!!errors.genre} helperText={errors.genre?.message} />
          <TextField margin="normal" fullWidth label="Description / Summary" multiline rows={4} {...register('description', { required: 'Description is required' })} error={!!errors.description} helperText={errors.description?.message} />
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, height: '45px', bgcolor: '#2c3e50' }}>Add Book to Catalog</Button>
        </Box>
      </Box>
    </Container>
  );
};
export default AddBook;