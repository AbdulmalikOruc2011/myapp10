import { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { BookProvider } from './context/BookContext';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { CustomThemeProvider } from './context/CustomThemeContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import BookDetails from './pages/BookDetails';
import ReadingList from './pages/ReadingList';
import AddBook from './pages/AddBook';
const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/signin" />;
};
function App() {
  return (
    <CustomThemeProvider>
      <AuthProvider>
        <BookProvider>
          <Router>
            <Navbar />
            <Routes>
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
              <Route path="/book/:id" element={<ProtectedRoute><BookDetails /></ProtectedRoute>} />
              <Route path="/reading-list" element={<ProtectedRoute><ReadingList /></ProtectedRoute>} />
              <Route path="/add-book" element={<ProtectedRoute><AddBook /></ProtectedRoute>} />
            </Routes>
          </Router>
        </BookProvider>
      </AuthProvider>
    </CustomThemeProvider>
  );
}
export default App;