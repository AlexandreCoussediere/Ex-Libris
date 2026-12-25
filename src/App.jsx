import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import FichePage from './pages/FichePage';
import AutoLinkText from './components/AutoLinkText';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/fiche/:id" element={<FichePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;