import React, { useState } from 'react';
import { productos } from '../data/db';
import { ProductoCard } from '../components/ProductoCard';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTag } from '@fortawesome/free-solid-svg-icons';

function Productos() {
  
  const categorias = ['Todos', ...new Set(productos.map(p => p.category))];


  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos');

  // 3. Filtramos los productos
  const productosFiltrados = productos.filter(p => {
    if (categoriaSeleccionada === 'Todos') return true; 
    return p.category === categoriaSeleccionada; 
  });

  return (
    <section className="py-5" style={{ backgroundColor: '#f9f7f4' }}>
      <div className="container">
        <h1 className="text-center mb-4" style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem', color: '#8e685a' }}>
          Nuestros Productos
        </h1>

        {/* 4. Botones de Categoría */}
        <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
          {categorias.map(categoria => (
            <button
              key={categoria}
              className={`btn ${categoriaSeleccionada === categoria ? 'btn-primary' : 'btn-outline-secondary'}`}
              style={{ borderRadius: '50px', fontWeight: 600 }}
              onClick={() => setCategoriaSeleccionada(categoria)}
            >
              {categoria !== 'Todos' && <FontAwesomeIcon icon={faTag} className="me-2" />}
              {categoria}
            </button>
          ))}
        </div>

        {/* 5. Grilla de productos filtrados */}
        <div className="row">
          {productosFiltrados.length > 0 ? (
            productosFiltrados.map(p => (
              <ProductoCard key={p.name} producto={p} />
            ))
          ) : (
            <div className="col-12 text-center text-secondary">
              <p>No se encontraron productos en esta categoría.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Productos;