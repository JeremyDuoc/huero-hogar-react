import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSave, faTimes } from '@fortawesome/free-solid-svg-icons';
import { productos } from '../../data/db'; // Importamos la DB



const categorias = Array.from(new Set(productos.map(p => p.category)));

function AdminEditarProducto() {
  const navigate = useNavigate();

  const { nombreProducto } = useParams<{ nombreProducto: string }>();


  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState(0);
  const [categoria, setCategoria] = useState(categorias[0]);
  const [imagenUrl, setImagenUrl] = useState('');


  useEffect(() => {
    const productoAEditar = productos.find(p => p.name === nombreProducto);

    if (productoAEditar) {

      setNombre(productoAEditar.name);
      setDescripcion(productoAEditar.description);
      setPrecio(productoAEditar.price);
      setCategoria(productoAEditar.category);
      setImagenUrl(productoAEditar.image);
    } else {
      toast.error('Producto no encontrado');
      navigate('/admin/productos');
    }
  }, [nombreProducto, navigate]); 

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log('Producto Actualizado (simulado):', { nombre, precio, categoria });
    toast.success(`¡Producto "${nombre}" actualizado con éxito! (simulación)`);

    navigate('/admin/productos');
  };

  return (
    <div className="container-fluid p-4">
      <h1 className="h2 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
        Editar Producto
      </h1>

      <div className="card shadow-sm">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            
            <div className="mb-3">
              <label htmlFor="nombre" className="form-label fw-bold">Nombre del Producto (ID)</label>
              <input 
                type="text" 
                className="form-control" 
                id="nombre"
                value={nombre}
                readOnly
                disabled
              />
              <small className="form-text text-muted">El nombre (ID) no se puede cambiar.</small>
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

              {/* Campo Categoría */}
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
                Guardar Cambios
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminEditarProducto;