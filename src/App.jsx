import Favorites from './pages/Favorites';
import Home from './pages/Home';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import './css/App.css';
import { MovieProvider } from './context/MovieContex';

function App() {
  return (
    <MovieProvider>
      <div>
        <NavBar />
        <main className="main-contnet">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
      </div>
    </MovieProvider>
  );
}

export default App;
