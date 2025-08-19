import { useEffect, useState } from "react";
import $ from "jquery";
import "datatables.net-dt";
import axios from "axios";
import { Icon } from "@iconify/react/dist/iconify.js";
import { Link } from "react-router-dom";

const TablaTransacciones = () => {
  const [transacciones, setTransacciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/transacciones`);
        setTransacciones(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (!loading && !error && transacciones.length > 0) {
      const table = $("#dataTable").DataTable({
        pageLength: 10,
        
      });
      return () => {
        table.destroy(true);
      };
    }
  }, [loading, error, transacciones]);

  const formatFecha = (fechaString) => {
    const fecha = new Date(fechaString);
    return fecha.toLocaleDateString("es-MX", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusClass = (estado) => {
    switch (estado) {
      case "COMPLETED":
        return "bg-success-focus text-success-main";
      case "PENDING":
        return "bg-warning-focus text-warning-main";
      case "FAILED":
        return "bg-danger-focus text-danger-main";
      default:
        return "bg-secondary-focus text-secondary-main";
    }
  };

  if (loading) return <div>Cargando transacciones...</div>;
  if (error) return <div>Error al cargar transacciones: {error}</div>;

  return (
    <div className="card basic-data-table">
      <div className="card-header">
        <h5 className="card-title mb-0">Transacciones</h5>
      </div>
      <div className="card-body">
        <table
          className="table bordered-table mb-0"
          id="dataTable"
          data-page-length={10}
        >
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Cliente</th>
              <th scope="col">Nombre cuenta</th>
              <th scope="col">Fecha</th>
              <th scope="col" className="dt-orderable-asc dt-orderable-desc">
                Monto
              </th>
              <th scope="col">Estado</th>
              
            </tr>
          </thead>
          <tbody>
            {transacciones.map((transaccion) => (
              <tr key={transaccion.id}>
                <td>
                  <Link
                      to={`/transacciones/cliente/${transaccion.id_cliente}`}>{transaccion.paypal_id}</Link></td>
                <td>
                  <div className="d-flex align-items-center">
                    <h6 className="text-md mb-0 fw-medium flex-grow-1">
                      <Link
                      to={`/cliente/${transaccion.id_cliente}`}>
                      {transaccion.nombre_cliente}
                      </Link>
                    </h6>
                  </div>
                </td>
                <td>
                  <div className="d-flex align-items-center">
                    <h6 className="text-md mb-0 fw-medium flex-grow-1">
                      {transaccion.nombre_pagador}
                    </h6>
                  </div>
                </td>
                <td>{formatFecha(transaccion.fecha_creacion)}</td>
                <td>
                  {transaccion.moneda} {transaccion.monto}
                </td>
                <td>
                  <span
                    className={`${getStatusClass(
                      transaccion.estado
                    )} px-24 py-4 rounded-pill fw-medium text-sm`}
                  >
                    {transaccion.estado}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TablaTransacciones;