import { useContext } from 'react';
import { BookContext } from '../context/BookContext.js';
import BookCard from '../components/BookCard.js';
import { Container, Grid, Typography, Select, MenuItem, Button, Box } from '@mui/material';
const ReadingList = () => {
  const { readingList, updateStatus, removeFromReadingList } = useContext(BookContext);
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 4 }}>My Reading List</Typography>
      {readingList.length === 0 ? (
        <Typography variant="h6" color="text.secondary" align="center">Your reading list is empty. Explore catalog to add books!</Typography>
      ) : (
        <Grid container spacing={3}>
          {readingList.map(book => (
            <Grid item key={book.id} xs={12} sm={6} md={4}>
              <BookCard book={book} actionButton={
                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Select size="small" fullWidth value={book.status} onChange={(e) => updateStatus(book.id, e.target.value)}>
                    <MenuItem value="Want to Read">Want to Read</MenuItem>
                    <MenuItem value="Reading">Reading</MenuItem>
                    <MenuItem value="Completed">Completed</MenuItem>
                  </Select>
                  <Button size="small" variant="contained" fullWidth sx={{ bgcolor: '#e74c3c', '&:hover': { bgcolor: '#c0392b' } }} onClick={() => removeFromReadingList(book.id)}>
                    Remove
                  </Button>
                </Box>
              } />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};
export default ReadingList;