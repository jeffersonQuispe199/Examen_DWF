import React from 'react';

export default function TarjetaNoticia({ noticia }) {
  return (
    <article className="card">
      <h3 className="card-title">{noticia.title}</h3>
      <p className="card-body">{noticia.body}</p>
      <button className="card-btn">Leer más</button>
    </article>
  );
}