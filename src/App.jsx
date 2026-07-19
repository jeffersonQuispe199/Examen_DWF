import React from 'react';
import Header from './components/Header';
import ListaNoticias from './components/ListaNoticias';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <ListaNoticias />
      </main>
    </div>
  );
}

export default App;