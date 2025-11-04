import React from 'react';
import toast from 'react-hot-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash, faPlus } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../../context/AuthContext';

function AdminUsuarios() {
  const { users } = useAuth();

  const handleEdit = (userName: string) => {
    toast(`Próximamente: Editar ${userName}`);
  };

  const handleDelete = (userName: string) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar a "${userName}"?`)) {
      toast.success(`"${userName}" eliminado (simulación)`);
    }
  };

  const handleNewUser = () => {
    toast('Próximamente: Formulario de Nuevo Usuario');
  };

  // Función para formatear la fecha (corregida)
  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('es-CL');
  };

  return (
    <div className="container-fluid p-4">
      {/* --- Encabezado --- */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h2" style={{ fontFamily: "'Playfair Display', serif" }}>
          Administrar Usuarios
        </h1>
        <button className="btn btn-primary" onClick={handleNewUser}>
          <FontAwesomeIcon icon={faPlus} className="me-2" />
          Nuevo Usuario
        </button>
      </div>

      {/* --- Tabla --- */}
      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th scope="col">Nombre</th>
                <th scope="col">Correo</th>
                <th scope="col">Rol</th>
                <th scope="col">Teléfono</th>
                <th scope="col">Miembro desde</th>
                <th scope="col" className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="fw-bold">{user.nombre}</td>
                  <td>{user.correo}</td>
                  <td>
                    {user.role === 'admin' ? (
                      <span className="badge bg-danger">Admin</span>
                    ) : (
                      <span className="badge bg-info text-dark">Cliente</span>
                    )}
                  </td>
                  <td>{user.telefono || 'N/A'}</td>
                  <td>{formatDate(user.fechaRegistro)}</td>
                  <td className="text-end">
                    <button 
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => handleEdit(user.nombre)}
                    >
                      <FontAwesomeIcon icon={faEdit} /> Editar
                    </button>
                    <button 
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(user.nombre)}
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


export default AdminUsuarios;