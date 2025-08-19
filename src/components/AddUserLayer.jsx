import { Icon } from "@iconify/react/dist/iconify.js";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddUserLayer = () => {
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    rol: "Usuario", // Valor por defecto
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Validación básica
      if (!formData.username || !formData.email || !formData.password) {
        throw new Error("Nombre, correo y contraseña son obligatorios");
      }

      const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/register`, {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        rol: formData.rol
      });

      if (response.data) {
        alert("Usuario registrado exitosamente");
        navigate("/users-list"); // Redirige a la lista de usuarios
      }
    } catch (err) {
      console.error("Error al registrar usuario:", err);
      setError(err.response?.data?.error || err.message || "Error al registrar usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='card h-100 p-0 radius-12'>
      <div className='card-body p-24'>
        <div className='row justify-content-center'>
          <div className='col-xxl-6 col-xl-8 col-lg-10'>
            <div className='card border'>
              <div className='card-body'>
                <h6 className='text-md text-primary-light mb-16'>
                  Agregar Usuario
                </h6>
                {/* Upload Image Start */}

                {/* Upload Image End */}
                <form onSubmit={handleSubmit}>
                  {error && (
                    <div className="alert alert-danger mb-20">
                      {error}
                    </div>
                  )}
                  <div className='mb-20'>
                    <label
                      htmlFor='username'
                      className='form-label fw-semibold text-primary-light text-sm mb-8'
                    >
                      Nombre de usuario <span className='text-danger-600'>*</span>
                    </label>
                    <input
                      type='text'
                      className='form-control radius-8'
                      id='username'
                      placeholder='Enter username'
                      value={formData.username}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className='mb-20'>
                    <label
                      htmlFor='email'
                      className='form-label fw-semibold text-primary-light text-sm mb-8'
                    >
                      Correo <span className='text-danger-600'>*</span>
                    </label>
                    <input
                      type='text'
                      className='form-control radius-8'
                      id='email'
                      placeholder='Enter email address'
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className='mb-20'>
                    <label
                      htmlFor='rol'
                      className='form-label fw-semibold text-primary-light text-sm mb-8'
                    >
                      Rol
                    </label>
                    <select
                      className='form-control radius-8'
                      id='rol'
                      value={formData.rol}
                      onChange={handleChange}
                    >
                      <option value="Usuario">Usuario</option>
                      <option value="Administrador">Administrador</option>
                    </select>
                  </div>
                  <div className='mb-20'>
                    <label
                      htmlFor='password'
                      className='form-label fw-semibold text-primary-light text-sm mb-8'
                    >
                      Contraseña <span className='text-danger-600'>*</span>
                    </label>
                    <input
                      type='password'
                      className='form-control radius-8'
                      id='password'
                      placeholder='Ingresa una contraseña'
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className='d-flex align-items-center justify-content-center gap-3'>
                    <button
                      type='button'
                      className='border border-danger-600 bg-hover-danger-200 text-danger-600 text-md px-56 py-11 radius-8'
                      onClick={() => navigate(-1)}
                    >
                      Cancel
                    </button>
                    <button
                      type='submit'
                      className='btn btn-primary border border-primary-600 text-md px-56 py-12 radius-8'
                      disabled={loading}
                    >
                      {loading ? 'Registrando...' : 'Registrar'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddUserLayer;