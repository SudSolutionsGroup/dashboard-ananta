import { useEffect, useState, useRef } from "react";
import $ from "jquery";
import "datatables.net-dt/css/dataTables.dataTables.min.css";
import "datatables.net-dt";
import { Icon } from "@iconify/react/dist/iconify.js";
import { Link } from "react-router-dom";
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const TablaClientes = () => {
  const [clientes, setClientes] = useState([]);
  const [filteredClientes, setFilteredClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtroEstado, setFiltroEstado] = useState('todos');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [clienteToDelete, setClienteToDelete] = useState(null);
  const tableRef = useRef(null);
  const dataTable = useRef(null);

  useEffect(() => {
    fetchClientes();
  }, []);

  const fetchClientes = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_API_URL}/clientes`);
      if (!response.ok) {
        throw new Error('Error al obtener los datos');
      }
      const data = await response.json();
      const sortedData = data.sort((a, b) => 
        new Date(b.fecha_contacto).getTime() - new Date(a.fecha_contacto).getTime()
      );
      setClientes(sortedData);
      setFilteredClientes(sortedData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (filtroEstado === 'todos') {
      setFilteredClientes(clientes);
    } else {
      let estadoId;
      if (filtroEstado === 'contactados') estadoId = 1;
      else if (filtroEstado === 'no-contactados') estadoId = 2;
      else if (filtroEstado === 'pendientes') estadoId = 3;
      
      setFilteredClientes(clientes.filter(cliente => cliente.id_estado_contacto === estadoId));
    }
  }, [filtroEstado, clientes]);

  useEffect(() => {
    // Destruir DataTable existente si hay uno
    if (dataTable.current) {
      dataTable.current.destroy();
      dataTable.current = null;
    }

    // Inicializar DataTable solo si hay datos
    if (filteredClientes.length > 0 && tableRef.current) {
      // Pequeño retraso para asegurar que el DOM esté actualizado
      setTimeout(() => {
        dataTable.current = $(tableRef.current).DataTable({
          pageLength: 10,
          order: [[2, 'desc']],
          columnDefs: [
            { targets: [2], type: 'date' }
          ],
          responsive: true,
          autoWidth: false
        });
      }, 0);
    }

    // Cleanup al desmontar el componente
    return () => {
      if (dataTable.current) {
        dataTable.current.destroy();
      }
    };
  }, [filteredClientes]);

  const handleDeleteClick = (id_cliente) => {
    setClienteToDelete(id_cliente);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!clienteToDelete) return;
    
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/clientes/${clienteToDelete}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) {
        throw new Error('Error al eliminar el cliente');
      }
      
      await fetchClientes();
      
    } catch (err) {
      setError(err.message);
    } finally {
      setShowDeleteModal(false);
      setClienteToDelete(null);
    }
  };

  const handleCloseModal = () => {
    setShowDeleteModal(false);
    setClienteToDelete(null);
  };

  const getEstadoColor = (estado) => {
    switch(estado) {
      case 1:
        return 'bg-success-focus text-success-main px-24 py-4 rounded-pill fw-medium text-sm';
      case 2:
        return 'bg-danger-focus text-danger-main px-24 py-4 rounded-pill fw-medium text-sm';
      case 3:
        return 'bg-warning-focus text-warning-main px-24 py-4 rounded-pill fw-medium text-sm';
      default:
        return '';
    }
  };

  if (loading) {
    return <div>Cargando clientes...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <>
      <div className='card basic-data-table'>
        <div className='card-header d-flex justify-content-between align-items-center'>
          <h5 className='card-title mb-0'>Clientes contactados</h5>
          <div className="d-flex align-items-center">
            <label htmlFor="filtroEstado" className="me-2 mb-0">Filtrar por estado:</label>
            <select 
              id="filtroEstado"
              className="form-select form-select-sm"
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              style={{width: 'auto'}}
            >
              <option value="todos">Todos</option>
              <option value="contactados">Contactados</option>
              <option value="no-contactados">No contactados</option>
              <option value="pendientes">Pendientes</option>
            </select>
          </div>
        </div>
        <div className='card-body' style={{overflowX: 'auto'}}>
          <table
            ref={tableRef}
            className='table table-striped bordered-table mb-0'
            id='dataTable'
            style={{width: '100%'}}
          >
            <thead>
              <tr>
                <th scope='col'>ID</th>
                <th scope='col'>Nombre</th>
                <th scope='col'>Fecha</th>
                <th scope='col'>Producto</th>
                <th scope='col'>Empresa</th>
                <th scope='col'>País</th>
                <th scope='col'>Contactado</th>
                <th scope='col'>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredClientes.map((cliente, index) => (
                <tr key={index}>
                  <td>{cliente.id_cliente}</td>
                  <td>
                    <div className='d-flex align-items-center'>
                      <h6 className='text-md mb-0 fw-medium flex-grow-1'>
                        {cliente.nombre_cliente}
                      </h6>
                    </div>
                  </td>
                  <td>
                      {format(new Date(cliente.fecha_contacto), "dd MMM yyyy, HH:mm", { locale: es })}
                  </td>
                  <td className="text-success text-decoration">
                    <Link to={`/${cliente.nombre_producto}`}>
                    {cliente.nombre_producto}
                    </Link>
                  </td>
                  <td>{cliente.empresa}</td>
                  <td>
                    {cliente.id_pais === 1 && (
                      <Icon icon="emojione-v1:flag-for-mexico" width="24" />
                    )}
                    {cliente.id_pais === 2 && (
                      <Icon icon="emojione-v1:flag-for-colombia" width="24" />
                    )}
                    {cliente.id_pais === 3 && (
                      <Icon icon="emojione-v1:flag-for-united-states" width="24" />
                    )}
                    <span style={{ marginLeft: 8 }}>{cliente.nombre_pais}</span>
                  </td>
                  <td>
                    <span className={getEstadoColor(cliente.id_estado_contacto)}>
                      {cliente.nombre_estado_contacto}
                    </span>
                  </td>
                  <td>
                    <Link
                      to={`/cliente/${cliente.id_cliente}`}
                      className='w-32-px h-32-px me-8 bg-primary-light text-primary-600 rounded-circle d-inline-flex align-items-center justify-content-center'
                    >
                      <Icon icon='iconamoon:eye-light' />
                    </Link>
                    <button
                      onClick={() => handleDeleteClick(cliente.id_cliente)}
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

      {/* Modal de confirmación para eliminar */}
      {showDeleteModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirmar eliminación</h5>
                <button type="button" className="btn-close" onClick={handleCloseModal}></button>
              </div>
              <div className="modal-body">
                <p>¿Estás seguro de que deseas eliminar este cliente? Esta acción no se puede deshacer.</p>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={handleCloseModal}
                >
                  Cancelar
                </button>
                <button 
                  type="button" 
                  className="btn btn-danger" 
                  onClick={handleConfirmDelete}
                >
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

export default TablaClientes;