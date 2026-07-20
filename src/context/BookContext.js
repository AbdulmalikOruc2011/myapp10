import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
export const BookContext = createContext();
export const BookProvider = ({ children }) => {
  const [apiBooks, setApiBooks] = useState([]);
  const [manualBooks, setManualBooks] = useState([]);
  const [readingList, setReadingList] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const savedManual = localStorage.getItem('manualBooks');
    const savedList = localStorage.getItem('readingList');
    if (savedManual) setManualBooks(JSON.parse(savedManual));
    if (savedList) setReadingList(JSON.parse(savedList));
    axios.get('https://openlibrary.org/search.json?q=fiction+history+science+fantasy&limit=40')
      .then(res => {
        if (res.data && res.data.docs) {
          const genresPool = ['Fiction', 'History', 'Science', 'Fantasy'];
          const formatted = res.data.docs.map((b, index) => {
            let selectedGenre = '';
            if (b.subject && b.subject.length > 0) {
              const subStr = b.subject.join(' ').toLowerCase();
              if (subStr.includes('fiction') || subStr.includes('novel')) selectedGenre = 'Fiction';
              else if (subStr.includes('history') || subStr.includes('war')) selectedGenre = 'History';
              else if (subStr.includes('science') || subStr.includes('physics') || subStr.includes('space')) selectedGenre = 'Science';
              else if (subStr.includes('fantasy') || subStr.includes('magic')) selectedGenre = 'Fantasy';
            }
            if (!selectedGenre) {
              selectedGenre = genresPool[index % genresPool.length];
            }
            return {
              id: b.key.replace('/works/', ''),
              title: b.title,
              author: b.author_name ? b.author_name[0] : 'Unknown Author',
              genre: selectedGenre,
              description: b.first_sentence ? b.first_sentence[0] : 'No description available for this volume.',
              image: b.cover_i ? `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg` : 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500'
            };
          });
          setApiBooks(formatted);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);
  const addManualBook = (book) => {
    const newBook = { ...book, id: Date.now().toString(), image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500' };
    const updated = [...manualBooks, newBook];
    setManualBooks(updated);
    localStorage.setItem('manualBooks', JSON.stringify(updated));
  };
  const addToReadingList = (book) => {
    if (!readingList.some(item => item.id === book.id)) {
      const updated = [...readingList, { ...book, status: 'Want to Read' }];
      setReadingList(updated);
      localStorage.setItem('readingList', JSON.stringify(updated));
    }
  };
  const updateStatus = (id, status) => {
    const updated = readingList.map(item => item.id === id ? { ...item, status } : item);
    setReadingList(updated);
    localStorage.setItem('readingList', JSON.stringify(updated));
  };
  const removeFromReadingList = (id) => {
    const updated = readingList.filter(item => item.id !== id);
    setReadingList(updated);
    localStorage.setItem('readingList', JSON.stringify(updated));
  };
  const allBooks = [...manualBooks, ...apiBooks].filter(book => book.title.toLowerCase() !== 'women on top');
  return (
    <BookContext.Provider value={{ books: allBooks, readingList, loading, addManualBook, addToReadingList, updateStatus, removeFromReadingList }}>
      {children}
    </BookContext.Provider>
  );
};