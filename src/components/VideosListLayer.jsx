import { useEffect, useState } from "react";
import $ from "jquery";
import "datatables.net-dt";
import { Icon } from "@iconify/react/dist/iconify.js";
import { Link } from "react-router-dom";
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import axios from "axios";

const VideosListLayer = () => {
  const [videos, setVideos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Estados para modales
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  
  // Estados para datos del video
  const [currentVideo, setCurrentVideo] = useState({
    id_video: '',
    titulo: '',
    url: '',
    id_categoria_video: ''
  });

  useEffect(() => {
    fetchVideos();
    fetchCategorias();
  }, []);

  // Función para obtener la miniatura del video
  const getVideoThumbnail = (url) => {
    if (!url) return '';
    
    // Para YouTube
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      let videoId = '';
      
      if (url.includes('youtube.com')) {
        const match = url.match(/[?&]v=([^&]+)/);
        videoId = match ? match[1] : '';
      } else if (url.includes('youtu.be')) {
        const match = url.match(/youtu.be\/([^&]+)/);
        videoId = match ? match[1] : '';
      }
      
      if (videoId) {
        return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
      }
    }
    
    // Para Vimeo
    if (url.includes('vimeo.com')) {
      const match = url.match(/vimeo.com\/(\d+)/);
      if (match) {
        const videoId = match[1];
        // Necesitaríamos hacer una llamada a la API de Vimeo para obtener la miniatura
        // Por ahora, devolvemos un marcador de posición
        return `https://i.vimeocdn.com/video/${videoId}_295x166.jpg`;
      }
    }
    
    // Si no es YouTube ni Vimeo, devolvemos un marcador de posición
    return 'https://via.placeholder.com/120x67?text=Sin+miniatura';
  };

  const fetchVideos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/videos`);
      
      if (response.data.success) {
        setVideos(response.data.data);
      } else {
        throw new Error('Error al obtener los videos');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategorias = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/videos/categorias`);
      if (response.data.success) {
        setCategorias(response.data.data);
      }
    } catch (err) {
      console.error('Error al obtener categorías:', err);
    }
  };

  useEffect(() => {
    if (videos.length > 0) {
      const table = $("#dataTable").DataTable({
        pageLength: 10,
        order: [[0, 'desc']],
      });
      return () => {
        table.destroy(true);
      };
    }
  }, [videos]);

  // Manejo de modales
  const openEditModal = (video) => {
    setCurrentVideo({
      id_video: video.id_video,
      titulo: video.titulo,
      url: video.url,
      id_categoria_video: video.id_categoria_video
    });
    setShowEditModal(true);
  };

  const openCreateModal = () => {
    setCurrentVideo({
      id_video: '',
      titulo: '',
      url: '',
      id_categoria_video: categorias[0]?.id_categoria_video || ''
    });
    setShowCreateModal(true);
  };

  const closeModals = () => {
    setShowDeleteModal(false);
    setShowEditModal(false);
    setShowCreateModal(false);
    setCurrentVideo({
      id_video: '',
      titulo: '',
      url: '',
      id_categoria_video: ''
    });
  };

  // Manejo de cambios en formularios
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentVideo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Funciones para enviar datos
  const handleCreateVideo = async () => {
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/videos`, currentVideo);

      if (response.data.success) {
        await fetchVideos();
        closeModals();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear el video');
    }
  };

  const handleUpdateVideo = async () => {
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_API_URL}/videos/${currentVideo.id_video}`,
        currentVideo
      );

      if (response.data.success) {
        await fetchVideos();
        closeModals();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error al actualizar el video');
    }
  };

  const handleDeleteVideo = async () => {
    if (!currentVideo.id_video) return;
    
    try {
      const response = await axios.delete(
        `${import.meta.env.VITE_API_URL}/videos/${currentVideo.id_video}`
      );
      
      if (response.data.success) {
        await fetchVideos();
        closeModals();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error al eliminar el video');
    }
  };

  const getCategoriaNombre = (idCategoria) => {
    const categoria = categorias.find(cat => cat.id_categoria_video === idCategoria);
    return categoria ? categoria.nombre_categoria_video : 'Sin categoría';
  };

  const getCategoriaColor = (idCategoria) => {
    const colors = [
      'bg-primary-focus text-primary-main',
      'bg-success-focus text-success-main',
      'bg-warning-focus text-warning-main',
      'bg-danger-focus text-danger-main',
      'bg-info-focus text-info-main'
    ];
    const index = idCategoria % colors.length;
    return `${colors[index]} px-24 py-4 rounded-pill fw-medium text-sm`;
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
          <h5 className='card-title mb-0'>Gestión de Videos</h5>
          <button onClick={openCreateModal} className="btn btn-primary">
            <Icon icon="material-symbols:add" className="me-2" />
            Nuevo Video
          </button>
        </div>
        <div className='card-body'>
          <table className='table bordered-table mb-0' id='dataTable'>
            <thead>
              <tr>
                <th>ID</th>
                <th>Portada</th>
                <th>Título</th>
                <th>URL</th>
                <th>Categoría</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {videos.map((video) => (
                <tr key={video.id_video}>
                  <td>{video.id_video}</td>
                  <td>
                    <img 
                      src={getVideoThumbnail(video.url)} 
                      alt={`Portada de ${video.titulo}`}
                      className="img-thumbnail"
                      style={{ width: '80px', height: 'auto' }}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/80x45?text=Sin+miniatura';
                      }}
                    />
                  </td>
                  <td>{video.titulo}</td>
                  <td>
                    <a 
                      href={video.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary text-decoration-underline"
                    >
                      Ver video
                    </a>
                  </td>
                  <td>
                    <span className={getCategoriaColor(video.id_categoria_video)}>
                      {getCategoriaNombre(video.id_categoria_video)}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => openEditModal(video)}
                      className='w-32-px h-32-px me-8 bg-primary-light text-primary-600 rounded-circle d-inline-flex align-items-center justify-content-center border-0'
                      title="Editar video"
                    >
                      <Icon icon='lucide:edit' />
                    </button>
                    <button
                      onClick={() => {
                        setCurrentVideo({ id_video: video.id_video });
                        setShowDeleteModal(true);
                      }}
                      className='w-32-px h-32-px me-8 bg-danger-focus text-danger-main rounded-circle d-inline-flex align-items-center justify-content-center border-0'
                      title="Eliminar video"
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

      {/* Modal para crear video */}
      {showCreateModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Crear Nuevo Video</h5>
                <button type="button" className="btn-close" onClick={closeModals}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Título del video</label>
                  <input
                    type="text"
                    className="form-control"
                    name="titulo"
                    value={currentVideo.titulo}
                    onChange={handleInputChange}
                    placeholder="Ingrese el título del video"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">URL del video</label>
                  <input
                    type="url"
                    className="form-control"
                    name="url"
                    value={currentVideo.url}
                    onChange={handleInputChange}
                    placeholder="https://ejemplo.com/video"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Categoría</label>
                  <select
                    className="form-select"
                    name="id_categoria_video"
                    value={currentVideo.id_categoria_video}
                    onChange={handleInputChange}
                  >
                    {categorias.map((categoria) => (
                      <option key={categoria.id_categoria_video} value={categoria.id_categoria_video}>
                        {categoria.nombre_categoria_video}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModals}>
                  Cancelar
                </button>
                <button type="button" className="btn btn-primary" onClick={handleCreateVideo}>
                  Crear Video
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal para editar video */}
      {showEditModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Editar Video</h5>
                <button type="button" className="btn-close" onClick={closeModals}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Título del video</label>
                  <input
                    type="text"
                    className="form-control"
                    name="titulo"
                    value={currentVideo.titulo}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">URL del video</label>
                  <input
                    type="url"
                    className="form-control"
                    name="url"
                    value={currentVideo.url}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Categoría</label>
                  <select
                    className="form-select"
                    name="id_categoria_video"
                    value={currentVideo.id_categoria_video}
                    onChange={handleInputChange}
                  >
                    {categorias.map((categoria) => (
                      <option key={categoria.id_categoria_video} value={categoria.id_categoria_video}>
                        {categoria.nombre_categoria_video}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModals}>
                  Cancelar
                </button>
                <button type="button" className="btn btn-primary" onClick={handleUpdateVideo}>
                  Guardar cambios
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal para eliminar video */}
      {showDeleteModal && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirmar eliminación</h5>
                <button type="button" className="btn-close" onClick={closeModals}></button>
              </div>
              <div className="modal-body">
                <p>¿Estás seguro de que deseas eliminar este video? Esta acción no se puede deshacer.</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModals}>
                  Cancelar
                </button>
                <button type="button" className="btn btn-danger" onClick={handleDeleteVideo}>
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

export default VideosListLayer;