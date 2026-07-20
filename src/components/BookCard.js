import { Card, CardMedia, CardContent, Typography, CardActions, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
const BookCard = ({ book, actionButton }) => {
  return (
    <Card sx={{ width: '100%', minWidth: 0, height: '450px', display: 'flex', flexDirection: 'column', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 20px rgba(0,0,0,0.05)', transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', '&:hover': { transform: 'translateY(-12px)', boxShadow: '0 20px 30px rgba(0,0,0,0.15)', '& .card-media': { transform: 'scale(1.08)' } } }}>
      <Box sx={{ overflow: 'hidden', position: 'relative', height: '240px', minHeight: '240px', width: '100%' }}>
        <CardMedia component="img" image={book.image} alt={book.title} className="card-media" sx={{ height: '100%', width: '100%', objectFit: 'cover', transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)' }} />
      </Box>
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1, p: 3, height: '150px', minWidth: 0, width: '100%', overflow: 'hidden' }}>
        <Typography variant="h6" component="div" sx={{ fontWeight: 700, width: '100%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {book.title}
        </Typography>
        <Typography variant="subtitle2" color="text.secondary" sx={{ width: '100%', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', mb: 1 }}>
          By <Link to={`/author/${encodeURIComponent(book.author)}`} style={{ textDecoration: 'none', color: '#3498db', fontWeight: 700 }}>{book.author}</Link>
        </Typography>
        <Box sx={{ mt: 'auto' }}>
          <Box sx={{ display: 'inline-block', backgroundColor: 'rgba(52, 152, 219, 0.1)', px: 1.5, py: 0.5, borderRadius: '6px' }}>
            <Typography variant="caption" sx={{ fontWeight: 700, color: '#3498db' }}>{book.genre}</Typography>
          </Box>
        </Box>
      </CardContent>
      <CardActions sx={{ p: 3, pt: 0, height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <Button size="small" variant="outlined" component={Link} to={`/book/${book.id}`} sx={{ borderRadius: '8px', textTransform: 'none', fontWeight: 700 }}>Details</Button>
        {actionButton}
      </CardActions>
    </Card>
  );
};
export default BookCard;