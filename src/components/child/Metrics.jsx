import { Icon } from "@iconify/react/dist/iconify.js";
import useReactApexChart from "../../hook/useReactApexChart";
import { useEffect, useState } from 'react';
import axios from 'axios';

const Metrics = () => {
  let { createChartTen, createChatEleven } = useReactApexChart();
  const [stats, setStats] = useState({
    total: 0,
    contactados: 0,
    noContactados: 0,
    pendientes: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/metrics`);
        setStats({
          total: response.data.clientes.total,
          contactados: response.data.clientes.contactados,
          noContactados: response.data.clientes.no_contactados,
          pendientes: response.data.clientes.pendientes
        });
      } catch (error) {
        console.error('Error fetching metrics:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className='card-body mb-20'>
      <div className='row row-cols-xxxl-5 row-cols-lg-4 row-cols-sm-2 row-cols-1 gy-4'>
        <div className='col'>
          <div className='card shadow-none border bg-gradient-start-1'>
            <div className='card-body p-20'>
              <div className='d-flex flex-wrap align-items-center justify-content-between gap-3'>
                <div>
                  <p className='fw-medium text-primary-light mb-1'>
                    Clientes
                  </p>
                  <h6 className='mb-0'>{stats.total}</h6>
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

        <div className='col'>
          <div className='card shadow-none border bg-gradient-start-4'>
            <div className='card-body p-20'>
              <div className='d-flex flex-wrap align-items-center justify-content-between gap-3'>
                <div>
                  <p className='fw-medium text-primary-light mb-1'>
                    Contactados
                  </p>
                  <h6 className='mb-0'>{stats.contactados}</h6>
                </div>
                <div className='w-50-px h-50-px bg-success-main rounded-circle d-flex justify-content-center align-items-center'>
                  <Icon
                    icon='gridicons:multiple-users'
                    className='text-base text-2xl mb-0'
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='col'>
          <div className='card shadow-none border bg-gradient-start-5'>
            <div className='card-body p-20'>
              <div className='d-flex flex-wrap align-items-center justify-content-between gap-3'>
                <div>
                  <p className='fw-medium text-primary-light mb-1'>
                    No contactados
                  </p>
                  <h6 className='mb-0'>{stats.noContactados}</h6>
                </div>
                <div className='w-50-px h-50-px bg-red rounded-circle d-flex justify-content-center align-items-center'>
                  <Icon
                    icon='gridicons:multiple-users'
                    className='text-base text-2xl mb-0'
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='col'>
          <div className='card shadow-none border bg-gradient-end-3'>
            <div className='card-body p-20'>
              <div className='d-flex flex-wrap align-items-center justify-content-between gap-3'>
                <div>
                  <p className='fw-medium text-primary-light mb-1'>
                    Pendientes
                  </p>
                  <h6 className='mb-0'>{stats.pendientes}</h6>
                </div>
                <div className='w-50-px h-50-px bg-yellow rounded-circle d-flex justify-content-center align-items-center'>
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

export default Metrics;