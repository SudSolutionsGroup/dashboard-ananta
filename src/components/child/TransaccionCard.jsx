import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Icon } from "@iconify/react/dist/iconify.js";

function TransaccionesCard({ clienteId }) {
  const [transacciones, setTransacciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedTransaction, setExpandedTransaction] = useState(null);

  useEffect(() => {
    const fetchTransacciones = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/transacciones/cliente/${clienteId}`);
        setTransacciones(response.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Error al cargar las transacciones');
      } finally {
        setLoading(false);
      }
    };
    fetchTransacciones();
  }, [clienteId]);

  const toggleTransactionDetails = (id) => {
    if (expandedTransaction === id) {
      setExpandedTransaction(null);
    } else {
      setExpandedTransaction(id);
    }
  };

  const getStatusBadge = (status) => {
    let badgeClass = '';
    let icon = '';
    
    switch (status) {
      case 'COMPLETED':
        badgeClass = 'bg-success text-white';
        icon = 'mdi:check-circle';
        break;
      case 'PENDING':
        badgeClass = 'bg-warning text-dark';
        icon = 'mdi:clock-outline';
        break;
      case 'FAILED':
      case 'DENIED':
        badgeClass = 'bg-danger text-white';
        icon = 'mdi:close-circle';
        break;
      case 'REFUNDED':
        badgeClass = 'bg-info text-white';
        icon = 'mdi:currency-usd-off';
        break;
      default:
        badgeClass = 'bg-secondary text-white';
        icon = 'mdi:help-circle';
    }
    
    return (
      <span className={`badge ${badgeClass} d-flex align-items-center gap-1`}>
        <Icon icon={icon} width={16} />
        {status}
      </span>
    );
  };

  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: currency || 'MXN'
    }).format(amount);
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

  if (transacciones.length === 0) return (
    <div className="alert alert-info mx-3 my-5 shadow-sm rounded-3">
      No se encontraron transacciones para este cliente
    </div>
  );

  return (
    <div className="mb-4">
      <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
        <div
          className="card-header bg-gradient text-white py-3"
          style={{ background: 'linear-gradient(90deg, #6610f2, #9b59b6)' }}
        >
          <h5 className="card-title mb-0 fw-bold d-flex align-items-center gap-2">
            <Icon icon="mdi:credit-card-multiple" width={24} />
            Transacciones del cliente
          </h5>
        </div>
        
        <div className="card-body p-0">
          <div className="list-group list-group-flush">
            {transacciones.map((transaccion) => (
              <div key={transaccion.id} className="list-group-item border-0">
                <div 
                  className="d-flex justify-content-between align-items-center cursor-pointer"
                  onClick={() => toggleTransactionDetails(transaccion.id)}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-light rounded-3 p-2">
                      <Icon 
                        icon="mdi:credit-card" 
                        width={24} 
                        className={transaccion.estado === 'COMPLETED' ? 'text-success' : 'text-secondary'} 
                      />
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold">{transaccion.paypal_id}</h6>
                      <small className="text-muted">
                        {format(new Date(transaccion.fecha_creacion), "dd MMM yyyy, HH:mm", { locale: es })}
                      </small>
                    </div>
                  </div>
                  
                  <div className="d-flex align-items-center gap-3">
                    <div className="text-end">
                      <div className="fw-bold">{formatCurrency(transaccion.monto, transaccion.moneda)}</div>
                      <div>{getStatusBadge(transaccion.estado)}</div>
                    </div>
                    <Icon 
                      icon={expandedTransaction === transaccion.id ? "mdi:chevron-up" : "mdi:chevron-down"} 
                      width={20} 
                    />
                  </div>
                </div>
                
                {expandedTransaction === transaccion.id && (
                  <div className="mt-3 bg-light p-3 rounded-3">
                    <div className="row">
                      <div className="col-md-6">
                        <h6 className="fw-bold border-bottom pb-2">Información de la transacción</h6>
                        <ul className="list-unstyled">
                          <li className="mb-2">
                            <strong>ID PayPal:</strong> {transaccion.paypal_id}
                          </li>
                          <li className="mb-2">
                            <strong>Estado:</strong> {getStatusBadge(transaccion.estado)}
                          </li>
                          <li className="mb-2">
                            <strong>Monto:</strong> {formatCurrency(transaccion.monto, transaccion.moneda)}
                          </li>
                          <li className="mb-2">
                            <strong>Moneda:</strong> {transaccion.moneda}
                          </li>
                          <li className="mb-2">
                            <strong>Fecha creación:</strong> {format(new Date(transaccion.fecha_creacion), "dd MMM yyyy, HH:mm", { locale: es })}
                          </li>
                          <li className="mb-2">
                            <strong>Fecha actualización:</strong> {format(new Date(transaccion.fecha_actualizacion), "dd MMM yyyy, HH:mm", { locale: es })}
                          </li>
                        </ul>
                      </div>
                      
                      <div className="col-md-6">
                        <h6 className="fw-bold border-bottom pb-2">Información del pagador</h6>
                        <ul className="list-unstyled">
                          <li className="mb-2">
                            <strong>Nombre:</strong> {transaccion.nombre_pagador || transaccion.detalles_transaccion?.payer?.name?.given_name + ' ' + transaccion.detalles_transaccion?.payer?.name?.surname}
                          </li>
                          <li className="mb-2">
                            <strong>Correo:</strong> {transaccion.correo_pagador || transaccion.detalles_transaccion?.payer?.email_address}
                          </li>
                          {transaccion.detalles_transaccion?.payer?.address?.country_code && (
                            <li className="mb-2">
                              <strong>País:</strong> {transaccion.detalles_transaccion.payer.address.country_code}
                              {transaccion.detalles_transaccion.payer.address.country_code === 'MX' && (
                                <Icon icon="emojione-v1:flag-for-mexico" width="20" className="ms-2" />
                              )}
                              {transaccion.detalles_transaccion.payer.address.country_code === 'CO' && (
                                <Icon icon="emojione-v1:flag-for-colombia" width="20" className="ms-2" />
                              )}
                              {transaccion.detalles_transaccion.payer.address.country_code === 'US' && (
                                <Icon icon="emojione-v1:flag-for-united-states" width="20" className="ms-2" />
                              )}
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <h6 className="fw-bold border-bottom pb-2">Detalles adicionales</h6>
                      <div className="bg-white p-3 rounded-2">
                        <pre className="mb-0" style={{ whiteSpace: 'pre-wrap', fontSize: '0.85rem' }}>
                          {JSON.stringify(transaccion.detalles_transaccion, null, 2)}
                        </pre>
                      </div>
                    </div>
                    
                    {transaccion.detalles_transaccion?.links && (
                      <div className="mt-3">
                        <h6 className="fw-bold border-bottom pb-2">Enlaces PayPal</h6>
                        <div className="d-flex gap-2 flex-wrap">
                          {transaccion.detalles_transaccion.links.map((link, index) => (
                            <a 
                              key={index} 
                              href={link.href} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="btn btn-sm btn-outline-primary d-flex align-items-center gap-1"
                            >
                              <Icon icon="mdi:link" width={16} />
                              {link.rel}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        
        <div className="card-footer bg-white border-top text-muted">
          Mostrando {transacciones.length} transacción{transacciones.length !== 1 ? 'es' : ''}
        </div>
      </div>
    </div>
  );
}

export default TransaccionesCard;