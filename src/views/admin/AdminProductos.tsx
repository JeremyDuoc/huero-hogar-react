import React from 'react';
import toast from 'react-hot-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash, faPlus } from '@fortawesome/free-solid-svg-icons';
import { productos } from '../../data/db';
import { Link } from 'react-router-dom'; // <-- 1. IMPORTAMOS LINK

function AdminProductos() {

  const handleDelete = (productName: string) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar "${productName}"?`)) {
      toast.success(`"${productName}" eliminado (simulación)`);
    }
  };
  
  return (
    <div className="container-fluid p-4">
      {/* --- Encabezado de la Página --- */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h2" style={{ fontFamily: "'Playfair Display', serif" }}>
          Administrar Productos
        </h1>
        
        <Link to="/admin/productos/nuevo" className="btn btn-primary">
          <FontAwesomeIcon icon={faPlus} className="me-2" />
          Nuevo Producto
        </Link>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th scope="col">Imagen</th>
                <th scope="col">Nombre</th>
                <th scope="col">Categoría</th>
                <th scope="col">Precio</th>
                <th scope="col" className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((producto) => (
                <tr key={producto.name}> 
                  <td>
                    <img 
                      src={producto.image} 
                      alt={producto.name} 
                      style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
                    />
                  </td>
                  <td className="fw-bold">{producto.name}</td>
                  <td>
                    <span className="badge bg-secondary">{producto.category}</span>
                  </td>
                  <td>${producto.price.toLocaleString('es-CL')}</td>
                  
                  <td className="text-end">

                    <Link 
                      to={`/admin/productos/editar/${producto.name}`}
                      className="btn btn-sm btn-outline-primary me-2"
                    >
                      <FontAwesomeIcon icon={faEdit} /> Editar
                    </Link>
                    
                    <button 
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(producto.name)}
                    >
                      <FontAwesomeIcon icon={faTrash} /> Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminProductos;