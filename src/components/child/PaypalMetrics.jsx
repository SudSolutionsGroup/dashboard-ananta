import { Icon } from "@iconify/react/dist/iconify.js";
import useReactApexChart from "../../hook/useReactApexChart";
import { useEffect, useState } from 'react';
import axios from 'axios';

const PaypalMetrics = () => {
  let { createChartTen, createChatEleven } = useReactApexChart();
  const [stats, setStats] = useState({
    total: 0,
    contactados: 0,
    noContactados: 0,
    pendientes: 0,
    transacciones: 0,
    total_transacciones: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/metrics`);
        setStats({
  total: response.data.clientes.total,
  contactados: response.data.clientes.contactados,
  noContactados: response.data.clientes.no_contactados,
  pendientes: response.data.clientes.pendientes,
  transacciones: parseFloat(response.data.transacciones.total), // Asegurar que sea número
  total_transacciones: response.data.clientes.total_transacciones,
});
      } catch (error) {
        console.error('Error fetching metrics:', error);
      }
    };

    fetchStats();
  }, []);

  // Función para formatear números con separadores de miles y dos decimales
  const formatNumber = (num) => {
    return num.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  return (
    <div className='card-body mb-20'>
      <div className='row row-cols-xxxl-5 row-cols-lg-4 row-cols-sm-2 row-cols-1 gy-4'>
        <div className='col'>
            <div className='card shadow-none border bg-gradient-start-4'>
              <div className='card-body p-20'>
                <div className='d-flex flex-wrap align-items-center justify-content-between gap-3'>
                  <div>
                    <p className='fw-medium text-primary-light mb-1'>
                      Ingresos
                    </p>
                    <h6 className='mb-0'>${formatNumber(stats.transacciones)}</h6>
                  </div>
                  <div className='w-50-px h-50-px bg-success-main rounded-circle d-flex justify-content-center align-items-center'>
                    <Icon
                      icon='solar:wallet-bold'
                      className='text-base text-2xl mb-0'
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* card end */}
        </div>
        <div className='col'>
          <div className='card shadow-none border bg-gradient-start-1'>
            <div className='card-body p-20'>
              <div className='d-flex flex-wrap align-items-center justify-content-between gap-3'>
                <div>
                  <p className='fw-medium text-primary-light mb-1'>
                    Transacciones
                  </p>
                  <h6 className='mb-0'>{stats.total_transacciones}</h6>
                </div>
                <div className='w-50-px h-50-px bg-cyan rounded-circle d-flex justify-content-center align-items-center'>
                  <Icon
                    icon='gridicons:multiple-users'
                    className='text-base text-2xl mb-0'
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaypalMetrics;