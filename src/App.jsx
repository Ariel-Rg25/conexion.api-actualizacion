import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ListaPosts from './components/ListaPosts';
import DetallePost from './components/DetallePost';

function App() {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#1976d2', marginBottom: '30px' }}>
        App de Posts
      </h1>
      <Routes>
        <Route path="/" element={<ListaPosts />} />
        <Route path="/posts/:id" element={<DetallePost />} />
      </Routes>
    </div>
  );
}

export default App;