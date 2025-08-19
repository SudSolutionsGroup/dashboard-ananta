import { useEffect, useState } from "react";
import $ from "jquery";
import "datatables.net-dt";
import { Icon } from "@iconify/react/dist/iconify.js";
import { Link } from "react-router-dom";
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import axios from "axios";

const UsersListLayer = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Estados para modales
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  
  // Estados para datos del usuario
  const [currentUsuario, setCurrentUsuario] = useState({
    id: '',
    username: '',
    email: '',
    rol: 'usuario'
  });
  
  // Estados para contraseña
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  const [passwordError, setPasswordError] = useState('');

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/auth/usuarios`);
      
      if (response.status !== 200) {
        throw new Error('Error al obtener los datos');
      }
      
      const sortedData = response.data.sort((a, b) => 
        new Date(b.creado_en).getTime() - new Date(a.creado_en).getTime()
      );
      setUsuarios(sortedData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (usuarios.length > 0) {
      const table = $("#dataTable").DataTable({
        pageLength: 10,
        order: [[4, 'desc']],
      });
      return () => {
        table.destroy(true);
      };
    }
  }, [usuarios]);

  // Manejo de modales
  const openEditModal = (usuario) => {
    setCurrentUsuario({
      id: usuario.id,
      username: usuario.username,
      email: usuario.email,
      rol: usuario.rol
    });
    setShowEditModal(true);
  };

  const openPasswordModal = (usuario) => {
    setCurrentUsuario({
      id: usuario.id,
      username: usuario.username
    });
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setPasswordError('');
    setShowPasswordModal(true);
  };

  const closeModals = () => {
    setShowDeleteModal(false);
    setShowEditModal(false);
    setShowPasswordModal(false);
    setCurrentUsuario({
      id: '',
      username: '',
      email: '',
      rol: 'Usuario'
    });
  };

  // Manejo de cambios en formularios
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setCurrentUsuario(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Funciones para enviar datos
  const handleUpdateUsuario = async () => {
    try {
      const response = await axios.put(`${import.meta.env.VITE_API_URL}/auth/usuarios/${currentUsuario.id}`, {
        username: currentUsuario.username,
        email: currentUsuario.email,
        rol: currentUsuario.rol
      });

      if (response.status === 200) {
        await fetchUsuarios();
        closeModals();
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Error al actualizar usuario');
    }
  };

  const handleUpdatePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('Las contraseñas no coinciden');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setPasswordError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    try {
      const response = await axios.put(`${import.meta.env.VITE_API_URL}/auth/usuarios/${currentUsuario.id}/password`, {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });

      if (response.status === 200) {
        closeModals();
      }
    } catch (err) {
      setPasswordError(err.response?.data?.error || 'Error al cambiar contraseña');
    }
  };

  const handleDeleteUsuario = async () => {
    if (!currentUsuario.id) return;
    
    try {
      const response = await axios.delete(`${import.meta.env.VITE_API_URL}/auth/usuarios/${currentUsuario.id}`);
      
      if (response.status === 200) {
        await fetchUsuarios();
        closeModals();
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Error al eliminar usuario');
    }
  };

  const getRolColor = (rol) => {
    switch(rol) {
      case 'Administrador':
        return 'bg-danger-focus text-danger-main px-24 py-4 rounded-pill fw-medium text-sm';
      case 'Usuario':
        return 'bg-success-focus text-success-main px-24 py-4 rounded-pill fw-medium text-sm';
      default:
        return 'bg-secondary-focus text-secondary-main px-24 py-4 rounded-pill fw-medium text-sm';
    }
  };

  if (loading) {
    return <div className="text-center py-5"><div className="spinner-border" role="status"></div></div>;
  }

  if (error) {
    return <div className="alert alert-danger">Error: {error}</div>;
  }

  return (
    <>
      <div className='card basic-data-table'>
        <div className='card-header d-flex justify-content-between align-items-center'>
          <h5 className='card-title mb-0'>Usuarios registrados</h5>
          <Link to="/usuarios/nuevo" className="btn btn-primary">
            <Icon icon="material-symbols:add" className="me-2" />
            Nuevo usuario
          </Link>
        </div>
        <div className='card-body'>
          <table className='table bordered-table mb-0' id='dataTable'>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Rol</th>
                <th>Creación</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((usuario) => (
                <tr key={usuario.id}>
                  <td>{usuario.id}</td>
                  <td>{usuario.username}</td>
                  <td>{usuario.email}</td>
                  <td>
                    <span className={getRolColor(usuario.rol)}>
                      {usuario.rol}
                    </span>
                  </td>
                  <td>
                    {format(new Date(usuario.creado_en), "dd MMM yyyy, HH:mm", { locale: es })}
                  </td>
                  <td>
                    <button
                      onClick={() => openEditModal(usuario)}
                      className='w-32-px h-32-px me-8 bg-primary-light text-primary-600 rounded-circle d-inline-flex align-items-center justify-content-center border-0'
                    >
                      <Icon icon='lucide:edit' />
                    </button>
                    <button
                      onClick={() => openPasswordModal(usuario)}
                      className='w-32-px h-32-px me-8 bg-warning-focus text-warning-main rounded-circle d-inline-flex align-items-center justify-content-center border-0'
                      title="Cambiar contraseña"
                    >
                      <Icon icon='mdi:password' />
                    </button>
                    <button
                      onClick={() => {
                        setCurrentUsuario({ id: usuario.id });
                        setShowDeleteModal(true);
                      }}
                      className='w-32-px h-32-px me-8 bg-danger-focus text-danger-main rounded-circle d-inline-flex align-items-center justify-content-center border-0'
                    >
                      <Icon icon='mingcute:delete-2-line' />
                    </button>
                  </td>
                </tr>
              ))}           
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal para editar usuario */}
      {showEditModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Editar Usuario</h5>
                <button type="button" className="btn-close" onClick={closeModals}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Nombre de usuario</label>
                  <input
                    type="text"
                    className="form-control"
                    name="username"
                    value={currentUsuario.username}
                    onChange={handleEditChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Correo electrónico</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={currentUsuario.email}
                    onChange={handleEditChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Rol</label>
                  <select
                    className="form-select"
                    name="rol"
                    value={currentUsuario.rol}
                    onChange={handleEditChange}
                  >
                    <option value="usuario">Usuario</option>
                    <option value="admin">Administrador</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModals}>
                  Cancelar
                </button>
                <button type="button" className="btn btn-primary" onClick={handleUpdateUsuario}>
                  Guardar cambios
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal para cambiar contraseña */}
      {showPasswordModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Cambiar contraseña para {currentUsuario.username}</h5>
                <button type="button" className="btn-close" onClick={closeModals}></button>
              </div>
              <div className="modal-body">
                {passwordError && <div className="alert alert-danger">{passwordError}</div>}
                <div className="mb-3">
                  <label className="form-label">Contraseña actual</label>
                  <input
                    type="password"
                    className="form-control"
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Nueva contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Confirmar nueva contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModals}>
                  Cancelar
                </button>
                <button type="button" className="btn btn-primary" onClick={handleUpdatePassword}>
                  Cambiar contraseña
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal para eliminar usuario */}
      {showDeleteModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirmar eliminación</h5>
                <button type="button" className="btn-close" onClick={closeModals}></button>
              </div>
              <div className="modal-body">
                <p>¿Estás seguro de que deseas eliminar este usuario? Esta acción no se puede deshacer.</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModals}>
                  Cancelar
                </button>
                <button type="button" className="btn btn-danger" onClick={handleDeleteUsuario}>
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UsersListLayer;