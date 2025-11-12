import { useState } from 'react';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import GamesPage from './pages/GamesPage';
import StoriesPage from './pages/StoriesPage';
import ParentsPage from './pages/ParentsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} />}
      {currentPage === 'games' && <GamesPage />}
      {currentPage === 'stories' && <StoriesPage />}
      {currentPage === 'parents' && <ParentsPage />}
    </Layout>
  );
}

export default App;
