import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSave, faTimes } from '@fortawesome/free-solid-svg-icons';

import { productos } from '../../data/db';
const categorias = Array.from(new Set(productos.map(p => p.category)));

function AdminNuevoProducto() {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState(0);
  const [categoria, setCategoria] = useState(categorias[0]);
  const [imagenUrl, setImagenUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Previene la recarga de la página



    if (!nombre || precio <= 0) {
      toast.error('Por favor, completa el nombre y un precio válido.');
      return;
    }

    const nuevoProducto = {
      name: nombre,
      price: precio,
      image: imagenUrl || 'https://via.placeholder.com/250', // URL por defecto
      description: descripcion,
      category: categoria
    };

    console.log('Nuevo Producto (simulado):', nuevoProducto);
    toast.success(`¡Producto "${nombre}" creado con éxito! (simulación)`);

    // Redirigimos al usuario de vuelta a la tabla de productos
    navigate('/admin/productos');
  };

  return (
    <div className="container-fluid p-4">
      <h1 className="h2 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
        Crear Nuevo Producto
      </h1>

      <div className="card shadow-sm">
        <div className="card-body">
          {/* 3. Conectamos el formulario a nuestra función 'handleSubmit' */}
          <form onSubmit={handleSubmit}>
            
            {/* Campo Nombre */}
            <div className="mb-3">
              <label htmlFor="nombre" className="form-label fw-bold">Nombre del Producto</label>
              <input 
                type="text" 
                className="form-control" 
                id="nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            {/* Campo Descripción */}
            <div className="mb-3">
              <label htmlFor="descripcion" className="form-label fw-bold">Descripción</label>
              <textarea 
                className="form-control" 
                id="descripcion" 
                rows={3}
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
              ></textarea>
            </div>

            <div className="row">
              {/* Campo Precio */}
              <div className="col-md-6 mb-3">
                <label htmlFor="precio" className="form-label fw-bold">Precio (CLP)</label>
                <input 
                  type="number" 
                  className="form-control" 
                  id="precio"
                  min="0"
                  value={precio}
                  onChange={(e) => setPrecio(Number(e.target.value))}
                  required
                />
              </div>

              {/* Campo Categoría (Select) */}
              <div className="col-md-6 mb-3">
                <label htmlFor="categoria" className="form-label fw-bold">Categoría</label>
                <select 
                  className="form-select" 
                  id="categoria"
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                >
                  {categorias.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Campo URL de Imagen */}
            <div className="mb-3">
              <label htmlFor="imagenUrl" className="form-label fw-bold">URL de la Imagen</label>
              <input 
                type="text" 
                className="form-control" 
                id="imagenUrl"
                placeholder="https://ejemplo.com/imagen.jpg"
                value={imagenUrl}
                onChange={(e) => setImagenUrl(e.target.value)}
              />
            </div>

            {/* Botones de Acción */}
            <hr className="my-4" />
            <div className="text-end">
              <Link to="/admin/productos" className="btn btn-outline-secondary me-2">
                <FontAwesomeIcon icon={faTimes} className="me-2" />
                Cancelar
              </Link>
              <button type="submit" className="btn btn-primary">
                <FontAwesomeIcon icon={faSave} className="me-2" />
                Guardar Producto
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminNuevoProducto;