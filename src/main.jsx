import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import PostForm from './components/PostForm.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/component/PostForm" element={<PostForm />} />
        {/* آپ یہاں اور بھی routes شامل کر سکتے ہیں */}
      </Routes>
    </Router>
  </StrictMode>
);
