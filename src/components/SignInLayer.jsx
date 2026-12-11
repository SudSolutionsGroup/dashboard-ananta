import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from "@iconify/react/dist/iconify.js";
import { Link } from "react-router-dom";
import axios from 'axios';

const SignInLayer = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

try {
  const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, {
    username: formData.username,
    password: formData.password
  });

  localStorage.setItem('token', response.data.token);
  localStorage.setItem('user', JSON.stringify(response.data.usuario));
  
  // Actualizar el contexto de autenticación
  // Esto es importante para que PrivateRoute detecte el cambio
  window.location.href = '/'; // Redirección forzada
  // O mejor: usar navigate y actualizar el estado
} catch (err) {
  setError(err.response?.data?.error || 'Error al iniciar sesión');
  // Sin esto el botón se quedaba en "Iniciando sesión..." y no dejaba reintentar.
  setLoading(false);
}
  };

  return (
    <section className='auth bg-base d-flex flex-wrap'>
      <div className='auth-left d-lg-block d-none'>
        <div className='d-flex align-items-center flex-column h-100 justify-content-center'>
          <img src='assets/images/LOGOANANTA.png' alt='WowDash React Vite' />
        </div>
      </div>
      <div className='auth-right py-32 px-24 d-flex flex-column justify-content-center'>
        <div className='max-w-464-px mx-auto w-100'>
          <div>
            <Link to='/index' className='mb-40 max-w-290-px'>
              <img src='assets/images/logo copy.png' alt='WowDash React Vite' />
            </Link>
            <h4 className='mb-12'>Inicia sesión</h4>
            <p className='mb-32 text-secondary-light text-lg'>
              Bienvenido de nuevo. Por favor introduce tus datos
            </p>
          </div>
          {error && (
            <div className="alert alert-danger mb-3">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className='icon-field mb-16'>
              <span className='icon top-50 translate-middle-y'>
                <Icon icon='mdi:account' />
              </span>
              <input
                type='text'
                name='username'
                className='form-control h-56-px bg-neutral-50 radius-12'
                placeholder='Usuario'
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
            <div className='position-relative mb-20'>
              <div className='icon-field'>
                <span className='icon top-50 translate-middle-y'>
                  <Icon icon='solar:lock-password-outline' />
                </span>
                <input
                  type='password'
                  name='password'
                  className='form-control h-56-px bg-neutral-50 radius-12'
                  id='your-password'
                  placeholder='Contraseña'
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <span
                className='toggle-password ri-eye-line cursor-pointer position-absolute end-0 top-50 translate-middle-y me-16 text-secondary-light'
                data-toggle='#your-password'
              />
            </div>
            <div className=''>
              <div className='d-flex justify-content-between gap-2'>
                <div className='form-check style-check d-flex align-items-center'>
                  <input
                    className='form-check-input border border-neutral-300'
                    type='checkbox'
                    defaultValue=''
                    id='remeber'
                  />
                  <label className='form-check-label' htmlFor='remeber'>
                    Recuérdame{" "}
                  </label>
                </div>
              </div>
            </div>
            <button
              type='submit'
              className='btn btn-primary text-sm btn-sm px-12 py-16 w-100 radius-12 mt-32'
              disabled={loading}
            >
              {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SignInLayer;