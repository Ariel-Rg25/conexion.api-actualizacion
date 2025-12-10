import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { useFetch } from '../hooks/useFetch';

function ListaPosts() {
  const [pagina, setPagina] = useState(1);
  const [posts, setPosts] = useState([]);
  const { data: users, loading: usersLoading } = useFetch('https://jsonplaceholder.typicode.com/users');
  const [selectedUser, setSelectedUser] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const limite = 4;

  useEffect(() => {
    const cargarPosts = async () => {
      try {
        setCargando(true);
        setError(null);
        const url = `http://localhost:3001/posts?_page=${pagina}&_limit=${limite}`;
        const respuesta = await fetch(url);
        if (!respuesta.ok) {
          throw new Error(`Error al cargar posts: ${respuesta.status}`);
        }
        const datos = await respuesta.json();
        const posts = Array.isArray(datos) ? datos : (datos.data || []);

        // === FILTRO POR USUARIO ===
        let postsFiltrados = posts;
        if (selectedUser) {
          postsFiltrados = posts.filter(post => post.userId === parseInt(selectedUser));
        }
        setPosts(postsFiltrados); // ← CAMBIO AQUÍ
      } catch (err) {
        setError(err.message);
        setPosts([]);
      } finally {
        setCargando(false);
      }
    };

    cargarPosts();
  }, [pagina, limite, selectedUser]); // ← ¡AGREGADO selectedUser como dependencia!

  // ... (cargando y error)
return (
  <div>
    <div className="filter-container">
      <label>Filtrar por usuario:</label>
      {usersLoading ? (
        <span>Cargando usuarios...</span>
      ) : (
        <select
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
          className="filter-select"
        >
          <option value="">Todos los usuarios</option>
          {users && users.map(user => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>
      )}
    </div>

    <div className="posts-grid">
      {posts.map(post => (
        <div key={post.id} className="post-card">
          <h3>{post.title}</h3>
          <p>{post.body.substring(0, 100)}...</p>
          <Link to={`/posts/${post.id}`} className="btn-ver-detalle">
            Ver Detalle
          </Link>
        </div>
      ))}
    </div>

    <div className="paginacion">
      <button
        onClick={() => setPagina(p => Math.max(1, p - 1))}
        disabled={pagina === 1}
        className="btn-paginacion"
      >
        ← Anterior
      </button>
      <span className="pagina-actual">Página {pagina}</span>
      <button
        onClick={() => setPagina(p => p + 1)}
        disabled={posts.length < limite}
        className="btn-paginacion"
      >
        Siguiente →
      </button>
    </div>
  </div>
);
}

export default ListaPosts;