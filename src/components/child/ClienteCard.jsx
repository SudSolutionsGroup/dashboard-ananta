import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Icon } from "@iconify/react/dist/iconify.js";

function ClienteCard({ clienteId }) {
  const [cliente, setCliente] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [estadoContacto, setEstadoContacto] = useState(null);
  const [saving, setSaving] = useState(false);
  const [emailData, setEmailData] = useState({
    subject: '',
    message: ''
  });
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [showEmailDetails, setShowEmailDetails] = useState(false);

  useEffect(() => {
    const fetchCliente = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/clientes/${clienteId}`);
        setCliente(response.data);
        setEstadoContacto(response.data.id_estado_contacto);
        // Prellenar el asunto del correo con información del cliente
        setEmailData(prev => ({
          ...prev,
          subject: `Contacto sobre ${response.data.nombre_producto || 'tu consulta'}`
        }));
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Error al cargar el cliente');
      } finally {
        setLoading(false);
      }
    };
    fetchCliente();
  }, [clienteId]);

  const handleSave = async () => {
    try {
      setSaving(true);
      await axios.put(`${import.meta.env.VITE_API_URL}/clientes/${clienteId}`, {
        id_estado_contacto: estadoContacto
      });
      setUpdateSuccess(true);
      setTimeout(() => setUpdateSuccess(false), 3000);
    } catch (err) {
      alert('Error al actualizar el estado');
    } finally {
      setSaving(false);
    }
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (!cliente.correo) {
      alert('El cliente no tiene un correo electrónico registrado');
      return;
    }

    try {
      setSendingEmail(true);
      await axios.post(`${import.meta.env.VITE_API_URL}/contacto/send`, {
        to: cliente.correo,
        subject: emailData.subject,
        text: emailData.message,
        clienteId: cliente.id_cliente
      });
      setEmailSent(true);
      setTimeout(() => setEmailSent(false), 3000);
      // Limpiar el formulario después de enviar
      setEmailData(prev => ({ ...prev, message: '' }));
    } catch (err) {
      alert('Error al enviar el correo: ' + (err.response?.data?.message || err.message));
    } finally {
      setSendingEmail(false);
    }
  };

  const handleEmailChange = (e) => {
    const { name, value } = e.target;
    setEmailData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const getEstadoClass = () => {
    switch (estadoContacto) {
      case 1: return 'bg-success-focus text-success-main';
      case 2: return 'bg-danger-focus text-danger-main';
      case 3: return 'bg-warning-focus text-warning-main';
      default: return 'bg-secondary text-white';
    }
  };

  if (loading) return (
    <div className="d-flex justify-content-center my-5">
      <div className="spinner-border " role="status">
        <span className="visually-hidden">Cargando...</span>
      </div>
    </div>
  );

  if (error) return (
    <div className="alert alert-danger mx-3 my-5 shadow-sm rounded-3">
      <strong>Error:</strong> {error}
    </div>
  );

  if (!cliente) return (
    <div className="alert alert-warning mx-3 my-5 shadow-sm rounded-3">
      No se encontró el cliente
    </div>
  );

  const isPymesProduct = cliente.nombre_producto === "Pymes";

  return (
    <div className="mb-4">
      {/* Card del cliente */}
      <div className="card mb-3 border-0 shadow-lg rounded-4 overflow-hidden">
        {/* Header */}
        <div
          className="card-header bg-gradient text-white d-flex justify-content-between align-items-center py-3"
          style={{ background: 'linear-gradient(90deg, #0062E6, #33AEFF)' }}
        >
          <h5 className="card-title mb-0 fw-bold">{cliente.nombre_cliente}</h5>
          <div className="d-flex align-items-center gap-2">
            <div className="position-relative">
              <select
                value={estadoContacto || ''}
                onChange={(e) => setEstadoContacto(parseInt(e.target.value))}
                className={`form-select form-select-sm shadow-sm rounded-pill fw-semibold pe-5 ${getEstadoClass()}`}
                style={{
                  width: '200px',
                  border: '1px solid #ccc',
                  cursor: 'pointer',
                  appearance: 'none',
                  paddingLeft: '35px'
                }}
              >
                <option value="">Seleccione</option>
                <option value={1}>Contactado</option>
                <option value={2}>No contactado</option>
                <option value={3}>Pendiente</option>
              </select>
              <Icon
                icon={
                  estadoContacto === 1
                    ? "mdi:check-circle"
                    : estadoContacto === 2
                    ? "mdi:close-circle"
                    : estadoContacto === 3
                    ? "mdi:clock-outline"
                    : "mdi:help-circle"
                }
                className="position-absolute"
                style={{
                  left: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontSize: '1.1rem',
                  color:
                    estadoContacto === 1
                      ? "#198754"
                      : estadoContacto === 2
                      ? "#dc3545"
                      : estadoContacto === 3
                      ? "#ffc107"
                      : "#6c757d"
                }}
              />
            </div>

            {cliente.id_pais === 1 && <Icon icon="emojione-v1:flag-for-mexico" width="28" />}
            {cliente.id_pais === 2 && <Icon icon="emojione-v1:flag-for-colombia" width="28" />}
            {cliente.id_pais === 3 && <Icon icon="emojione-v1:flag-for-united-states" width="28" />}
          </div>
        </div>

        {/* Body */}
        <div className="card-body bg-light">
          <div className="row">
            {/* Columna izquierda */}
            <div className="col-md-6">
              <ul className="list-group list-group-flush mb-3">
                <li className="list-group-item bg-transparent border-0">
                  <strong>Teléfono:</strong> {cliente.telefono || <em>No proporcionado</em>}
                </li>
                <li className="list-group-item bg-transparent border-0">
                  <strong>Correo:</strong> {cliente.correo || <em>No proporcionado</em>}
                </li>
                <li className="list-group-item bg-transparent border-0">
                  <strong>Empresa:</strong> {cliente.empresa || <em>No especificada</em>}
                </li>
                {isPymesProduct && (
                  <>
                    <li className="list-group-item bg-transparent border-0">
                      <strong>ID de PayPal:</strong> {cliente.paypal_id || <em>No disponible</em>}
                    </li>
                    <li className="list-group-item bg-transparent border-0">
                      <strong>Estado PayPal:</strong> 
                      <span className={`badge ${cliente.paypal_status === 'COMPLETED' ? 'bg-success' : 'bg-warning'} ms-2`}>
                        {cliente.paypal_status || <em>No disponible</em>}
                      </span>
                    </li>
                  </>
                )}
              </ul>
            </div>

            {/* Columna derecha */}
            <div className="col-md-6">
              <ul className="list-group list-group-flush mb-3">
                <li className="list-group-item bg-transparent border-0">
                  <strong>Producto:</strong> {cliente.nombre_producto || <em>No especificado</em>}
                </li>
                <li className="list-group-item bg-transparent border-0">
                  <strong>País:</strong> {cliente.nombre_pais || <em>No especificado</em>}
                </li>
                <li className="list-group-item bg-transparent border-0">
                  <strong>Fecha de contacto:</strong>{' '}
                  {format(new Date(cliente.fecha_contacto), "dd MMM yyyy, HH:mm", { locale: es })}
                </li>
                {isPymesProduct && (
                  <>
                    <li className="list-group-item bg-transparent border-0">
                      <strong>Monto pagado:</strong> ${cliente.monto_pagado || '0.00'}
                    </li>
                    <li className="list-group-item bg-transparent border-0">
                      <strong>Estado contacto:</strong> {cliente.nombre_estado_contacto || <em>No especificado</em>}
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>

          {/* Sección de módulos (solo para Pymes) */}
          {isPymesProduct && cliente.modulos && cliente.modulos.length > 0 && (
            <div className="mt-3">
              <h6 className="fw-bold">Módulos adquiridos:</h6>
              <div className="d-flex flex-wrap gap-2">
                {cliente.modulos.map((modulo, index) => (
                  <span key={index} className="badge bg-primary rounded-pill">
                    {modulo}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Sección de información de correo electrónico */}
          {cliente.email_id && (
            <div className="mt-4">
              <button 
                className="btn btn-sm btn-outline-secondary d-flex align-items-center"
                onClick={() => setShowEmailDetails(!showEmailDetails)}
              >
                <Icon icon={showEmailDetails ? "mdi:eye-off" : "mdi:eye"} className="me-1" />
                {showEmailDetails ? 'Ocultar' : 'Mostrar'} detalles del correo
              </button>
              
              {showEmailDetails && (
                <div className="card mt-2 border-0 shadow-sm">
                  <div className="card-header bg-light">
                    <h6 className="mb-0 fw-bold">Información del correo enviado</h6>
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-6">
                        {/* <p><strong>ID del correo:</strong> {cliente.email_id}</p> */}
                        <p><strong>Asunto:</strong> {cliente.subject}</p>
                        <p><strong>Enviado el:</strong> {format(new Date(cliente.sent_at), "dd MMM yyyy, HH:mm", { locale: es })}</p>
                        <p><strong>Estado:</strong>
                          {cliente.opened_at ? (
                            <span className="badge bg-success ms-2">
                              <Icon icon="mdi:check-circle" className="me-1" />
                              Abierto
                            </span>
                          ) : (
                            <span className="badge bg-secondary ms-2">
                              <Icon icon="mdi:close-circle" className="me-1" />
                              No abierto
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="col-md-6">
                        {cliente.opened_at && (
                          <>
                            <p><strong>Abierto el:</strong> {format(new Date(cliente.opened_at), "dd MMM yyyy, HH:mm", { locale: es })}</p>
                            <p><strong>Veces abierto:</strong> {cliente.opened_count || 1}</p>
                            <p><strong>Dirección IP:</strong> {cliente.ip_address}</p>
                            <p><strong>Navegador/SO:</strong> 
                              <span className="small ms-2 text-muted d-block">
                                {cliente.user_agent}
                              </span>
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="card-footer bg-white border-top d-flex justify-content-between align-items-center">
          <div>
            <strong>Mensaje:</strong>
            <p className="mt-2 mb-0 text-muted">{cliente.mensaje || <em>Sin mensaje</em>}</p>
          </div>
          <div className="d-flex align-items-center gap-3">
            {updateSuccess && (
              <div className="alert alert-success mb-0 py-2">
                <Icon icon="mdi:check-circle" className="me-2" />
                Estado actualizado correctamente
              </div>
            )}
            <button
              className="btn btn-primary"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? 'Guardando...' : 'Guardar'}
            </button>
          </div>
        </div>
      </div>

      {/* Card para enviar correo */}
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
        <div
          className="card-header bg-gradient text-white py-3"
          style={{ background: 'linear-gradient(90deg, #6c757d, #adb5bd)' }}
        >
          <h5 className="card-title mb-0 fw-bold">Enviar correo al cliente</h5>
        </div>
        
        <div className="card-body">
          {!cliente.correo ? (
            <div className="alert alert-warning">
              Este cliente no tiene un correo electrónico registrado.
            </div>
          ) : (
            <form onSubmit={handleEmailSubmit}>
              <div className="mb-3">
                <label htmlFor="emailSubject" className="form-label fw-semibold">Asunto</label>
                <input
                  type="text"
                  className="form-control"
                  id="emailSubject"
                  name="subject"
                  value={emailData.subject}
                  onChange={handleEmailChange}
                  required
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="emailMessage" className="form-label fw-semibold">Mensaje</label>
                <textarea
                  className="form-control"
                  id="emailMessage"
                  name="message"
                  rows="5"
                  value={emailData.message}
                  onChange={handleEmailChange}
                  required
                ></textarea>
              </div>
              
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  {emailSent && (
                    <div className="alert alert-success mb-0 py-2">
                      <Icon icon="mdi:check-circle" className="me-2" />
                      Correo enviado correctamente
                    </div>
                  )}
                </div>
                
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={sendingEmail || !cliente.correo}
                >
                  {sendingEmail ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Icon icon="mdi:email-send" className="me-2" />
                      Enviar correo
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default ClienteCard;