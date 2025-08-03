import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './components/Login';
import Comments from './components/Comments';
import FileUpload from './components/FileUpload';
import Items from './components/Items';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/comments" element={<Comments />} />
        <Route path="/upload" element={<FileUpload />} />
        <Route path="/items" element={<Items />} />
      </Routes>
    </Router>
  );
}

export default App;