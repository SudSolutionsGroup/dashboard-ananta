import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Icon } from "@iconify/react/dist/iconify.js";

function EmailSender() {
  const [clientes, setClientes] = useState([]);
  const [selectedCliente, setSelectedCliente] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [emailData, setEmailData] = useState({
    subject: '',
    message: ''
  });
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    const fetchClientes = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/clientes`);
        setClientes(response.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Error al cargar los clientes');
      } finally {
        setLoading(false);
      }
    };
    fetchClientes();
  }, []);

  const handleClienteChange = (e) => {
    const clienteId = e.target.value;
    setSelectedCliente(clienteId);
    
    // Prellenar el asunto si se selecciona un cliente
    if (clienteId) {
      const cliente = clientes.find(c => c.id_cliente == clienteId);
      if (cliente) {
        setEmailData(prev => ({
          ...prev,
          subject: `Contacto sobre ${cliente.nombre_producto || 'tu consulta'}`
        }));
      }
    }
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCliente) {
      alert('Por favor selecciona un cliente');
      return;
    }

    const cliente = clientes.find(c => c.id_cliente == selectedCliente);
    if (!cliente?.correo) {
      alert('El cliente seleccionado no tiene un correo electrónico registrado');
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
      // Limpiar el mensaje después de enviar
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

  if (loading) return (
    <div className="d-flex justify-content-center my-5">
      <div className="spinner-border" role="status">
        <span className="visually-hidden">Cargando...</span>
      </div>
    </div>
  );

  if (error) return (
    <div className="alert alert-danger mx-3 my-5 shadow-sm rounded-3">
      <strong>Error:</strong> {error}
    </div>
  );

  return (
    <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
      <div
        className="card-header bg-gradient text-white py-3"
        style={{ background: 'linear-gradient(90deg, #0062E6, #33AEFF)' }}
      >
        <h5 className="card-title mb-0 fw-bold">Enviar correo a cliente</h5>
      </div>
      
      <div className="card-body">
        <form onSubmit={handleEmailSubmit}>
          <div className="mb-3">
            <label htmlFor="clienteSelect" className="form-label fw-semibold">Seleccionar cliente</label>
            <select
              className="form-select"
              id="clienteSelect"
              value={selectedCliente}
              onChange={handleClienteChange}
              required
            >
              <option value="">-- Selecciona un cliente --</option>
              {clientes.map(cliente => (
                <option key={cliente.id_cliente} value={cliente.id_cliente}>
                  {cliente.nombre_cliente} - {cliente.correo || 'Sin correo'}
                </option>
              ))}
            </select>
          </div>
          
          {selectedCliente && (
            <>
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
            </>
          )}
          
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
              disabled={sendingEmail || !selectedCliente}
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
      </div>
    </div>
  );
}

export default EmailSender;