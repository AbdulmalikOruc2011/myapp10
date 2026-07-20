import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Grid, Typography, Button, Box, CircularProgress, Paper, Chip, Fade } from '@mui/material';
import { BookContext } from '../context/BookContext';
const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books, loading: contextLoading } = useContext(BookContext);
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const localBook = books.find(b => b.id === id);
    if (localBook && !isNaN(id)) {
      setBook({
        title: localBook.title,
        description: localBook.description || 'No comprehensive description available for this volume.',
        image: localBook.image,
        subjects: localBook.genre ? [localBook.genre] : []
      });
      setLoading(false);
      return;
    }
    if (id && isNaN(id)) {
      setLoading(true);
      axios.get(`https://openlibrary.org/works/${id}.json`)
        .then(res => {
          const data = res.data;
          const description = data.description ? (typeof data.description === 'string' ? data.description : data.description.value) : 'No comprehensive description available for this volume.';
          const coverId = data.covers ? data.covers[0] : null;
          const image = coverId ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg` : 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500';
          setBook({
            title: data.title,
            description,
            image,
            subjects: data.subjects ? data.subjects.slice(0, 6) : []
          });
          setLoading(false);
        })
        .catch(() => {
          if (localBook) {
            setBook({
              title: localBook.title,
              description: localBook.description || 'No comprehensive description available for this volume.',
              image: localBook.image,
              subjects: localBook.genre ? [localBook.genre] : []
            });
          }
          setLoading(false);
        });
    } else {
      if (!contextLoading && !localBook) {
        setLoading(false);
      }
    }
  }, [id, books, contextLoading]);
  if (loading || (contextLoading && !book && !isNaN(id))) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
  }
  if (!book) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Book data could not be retrieved.</Typography>
        <Button variant="contained" onClick={() => navigate(-1)} sx={{ borderRadius: '8px', textTransform: 'none', fontWeight: 700 }}>Back</Button>
      </Container>
    );
  }
  return (
    <Fade in={true} timeout={600}>
      <Container sx={{ mt: 6, mb: 6 }}>
        <Button variant="outlined" onClick={() => navigate(-1)} sx={{ mb: 4, borderRadius: '8px', textTransform: 'none', fontWeight: 700 }}>Back to Catalog</Button>
        <Paper elevation={4} sx={{ p: 4, borderRadius: '16px', bgcolor: 'background.paper', overflow: 'hidden' }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ width: '100%', height: '420px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}>
                <img src={book.image} alt={book.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            </Grid>
            <Grid item xs={12} md={8} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary' }}>{book.title}</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, my: 1 }}>
                {book.subjects.map((sub, idx) => (
                  <Chip key={idx} label={sub} variant="outlined" sx={{ fontWeight: 700, borderRadius: '6px' }} />
                ))}
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mt: 2, color: 'text.primary' }}>Plot Summary & Overview</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, textAlign: 'justify', fontSize: '16px' }}>{book.description}</Typography>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Fade>
  );
};
export default BookDetails;