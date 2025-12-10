import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';

function DetallePost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: post, loading: postLoading, error: postError } = useFetch(
    `http://localhost:3001/posts/${id}`
  );

  const { data: user, loading: userLoading } = useFetch(
    post ? `https://jsonplaceholder.typicode.com/users/${post.userId}` : null
  );

  if (postLoading) return <p>Cargando post...</p>;
  if (postError) return <p style={{ color: 'red' }}>Error: {postError}</p>;
  if (!post) return <p>Post no encontrado</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: '20px',
          padding: '8px 16px',
          backgroundColor: '#1976d2',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        ← Volver
      </button>

      <h2 style={{ color: '#1976d2', marginBottom: '10px' }}>{post.title}</h2>
      <p style={{ marginBottom: '30px', lineHeight: '1.6' }}>{post.body}</p>

      {userLoading ? (
        <p>Cargando autor...</p>
      ) : user ? (
        <div
          style={{
            backgroundColor: '#e3f2fd',
            borderLeft: '5px solid #1976d2',
            padding: '15px',
            borderRadius: '8px'
          }}
        >
          <h3 style={{ margin: '0 0 8px 0', color: '#1976d2' }}>
            Autor: {user.name}
          </h3>
          <p style={{ margin: '4px 0' }}>
            <strong>Email:</strong> {user.email}
          </p>
          <p style={{ margin: '4px 0' }}>
            <strong>Teléfono:</strong> {user.phone}
          </p>
        </div>
      ) : null}
    </div>
  );
}

export default DetallePost;