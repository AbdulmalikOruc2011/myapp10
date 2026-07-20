import { useContext, useState } from 'react';
import { BookContext } from '../context/BookContext';
import BookCard from '../components/BookCard';
import { Container, Grid, TextField, Box, Typography, CircularProgress, Button, Tabs, Tab, InputAdornment } from '@mui/material';
const genreEmojis = {
  All: '📚',
  Fiction: '🎭',
  History: '📜',
  Science: '🔬',
  Fantasy: '🔮'
};
const Home = () => {
  const { books, readingList, addToReadingList, loading } = useContext(BookContext);
  const [search, setSearch] = useState('');
  const [genreFilter, setGenreFilter] = useState('All');
  const filteredBooks = books.filter(book => {
    const title = book.title ? book.title.toLowerCase() : '';
    const author = book.author ? book.author.toLowerCase() : '';
    const matchesSearch = title.includes(search.toLowerCase()) || author.includes(search.toLowerCase());
    const matchesGenre = genreFilter === 'All' || book.genre === genreFilter;
    return matchesSearch && matchesGenre;
  });
  const genres = ['All', 'Fiction', 'History', 'Science', 'Fantasy'];
  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
  }
  return (
    <Container sx={{ mt: 8, mb: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <Typography variant="h3" sx={{ fontWeight: 900, letterSpacing: '-1px', background: 'linear-gradient(45deg, #38bdf8 30%, #818cf8 90%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 1 }}>
          Explore the BookNest Universe
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 500, maxW: '600px', fontSize: '16px', lineHeight: 1.6 }}>
          Discover curated titles, track your personal reading journey, and dive into comprehensive literary summaries instantly.
        </Typography>
      </Box>
      <Box sx={{ mb: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <TextField fullWidth placeholder="Search globally by title or author..." value={search} onChange={(e) => setSearch(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start">🔍</InputAdornment> }} sx={{ maxWidth: '680px', '& .MuiOutlinedInput-root': { borderRadius: '50px', paddingLeft: '20px', backgroundColor: 'background.paper', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', '& fieldset': { borderColor: 'rgba(148, 163, 184, 0.2)' }, '&:hover fieldset': { borderColor: '#38bdf8' } } }} />
        <Box sx={{ borderBottom: 1, borderColor: 'rgba(148, 163, 184, 0.1)', width: '100%', display: 'flex', justifyContent: 'center' }}>
          <Tabs value={genreFilter} onChange={(e, newValue) => setGenreFilter(newValue)} variant="scrollable" scrollButtons="auto" sx={{ '& .MuiTab-root': { fontWeight: 700, fontSize: '15px', textTransform: 'none', px: 3, minHeight: '48px', color: 'text.secondary' }, '& .Mui-selected': { color: '#38bdf8 !important' }, '& .MuiTabs-indicator': { height: '3px', borderRadius: '3px', backgroundColor: '#38bdf8' } }}>
            {genres.map(g => (
              <Tab key={g} value={g} label={`${genreEmojis[g] || '🔖'} ${g}`} />
            ))}
          </Tabs>
        </Box>
      </Box>
      {filteredBooks.length === 0 ? (
        <Typography align="center" variant="h6" color="text.secondary" sx={{ fontWeight: 700, mt: 6 }}>No books found matching your current criteria.</Typography>
      ) : (
        <Grid container spacing={4}>
          {filteredBooks.map((book) => (
            <Grid item key={book.id} xs={12} sm={6} md={4} lg={3} sx={{ display: 'flex', minWidth: 0 }}>
              <Box sx={{ width: '100%', minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                <BookCard book={book} actionButton={
                  <Button size="small" variant="contained" disabled={readingList.some(item => item.id === book.id)} onClick={() => addToReadingList(book)} sx={{ borderRadius: '8px', textTransform: 'none', fontWeight: 700, boxShadow: 'none', bgcolor: '#38bdf8', color: '#0f172a', '&:hover': { bgcolor: '#0ea5e9', boxShadow: 'none' }, '&.Mui-disabled': { bgcolor: 'rgba(148, 163, 184, 0.15)', color: 'text.secondary' } }}>
                    {readingList.some(item => item.id === book.id) ? 'Added' : 'Add to List'}
                  </Button>
                } />
              </Box>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};
export default Home;