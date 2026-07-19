import React, { useState, useEffect } from 'react';
import TarjetaNoticia from './TarjetaNoticia';

export default function ListaNoticias() {
  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Error al conectar con el servidor');
        }
        return response.json();
      })
      .then((data) => {
        // Limitamos a los primeros 12 posts
        setNoticias(data.slice(0, 12));
        setCargando(false);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
  }, []); // Arreglo de dependencias vacío

  if (cargando) return <div className="loading">Cargando noticias...</div>;
  if (error) return <div className="error-message">Error: {error}</div>;

  return (
    <section className="news-grid">
      {noticias.map((noticia) => (
        <TarjetaNoticia key={noticia.id} noticia={noticia} />
      ))}
    </section>
  );
}