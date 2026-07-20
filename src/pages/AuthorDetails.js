import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Typography, Grid, Card, CardContent, Button, Box, CircularProgress } from '@mui/material';
const AuthorDetails = () => {
  const { authorName } = useParams();
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    axios.get(`https://openlibrary.org/search.json?author=${encodeURIComponent(authorName)}&limit=9`)
      .then(res => {
        const formatted = res.data.docs.map(b => ({
          id: b.key.replace('/works/', ''),
          title: b.title,
          genre: b.subject ? b.subject[0] : 'General',
          image: b.cover_i ? `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg` : 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500'
        }));
        setBooks(formatted);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [authorName]);
  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
  }
  return (
    <Container sx={{ mt: 4 }}>
      <Button variant="outlined" onClick={() => navigate(-1)} sx={{ mb: 3 }}>Back</Button>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>Books by {authorName}</Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>Discover more works from this author via Open Library API</Typography>
      {books.length === 0 ? (
        <Typography variant="h6" color="text.secondary">No other books found for this author.</Typography>
      ) : (
        <Grid container spacing={3}>
          {books.map(book => (
            <Grid item key={book.id} xs={12} sm={6} md={4}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 3 }}>
                <img src={book.image} alt={book.title} style={{ height: '240px', objectFit: 'cover', width: '100%' }} />
                <CardContent>
                  <Typography variant="h6" noWrap>{book.title}</Typography>
                  <Typography variant="caption" sx={{ backgroundColor: '#edf2f7', padding: '4px 8px', borderRadius: '4px', fontWeight: 'bold', color: '#4a5568', mt: 1, display: 'inline-block' }}>{book.genre}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};
export default AuthorDetails;