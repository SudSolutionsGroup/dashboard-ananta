import React, { useState } from 'react';
import axios from 'axios';
import { Icon } from "@iconify/react/dist/iconify.js";

function HTMLSender() {
  const [emailData, setEmailData] = useState({
    to: '',
    subject: '',
    htmlContent: '',
    fromName: 'Equipo Ananta'
  });
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    
    if (!emailData.to || !emailData.subject || !emailData.htmlContent) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }

    // Validación básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailData.to)) {
      alert('Por favor ingresa una dirección de correo válida');
      return;
    }

    try {
      setSendingEmail(true);
      await axios.post(`${import.meta.env.VITE_API_URL}/contacto/send-custom-html`, {
        to: emailData.to,
        subject: emailData.subject,
        htmlContent: emailData.htmlContent,
        fromName: emailData.fromName
      });
      setEmailSent(true);
      setTimeout(() => setEmailSent(false), 3000);
    } catch (err) {
      alert('Error al enviar el correo: ' + (err.response?.data?.message || err.message));
    } finally {
      setSendingEmail(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEmailData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const loadSampleHTML = () => {
    setEmailData(prev => ({
      ...prev,
      htmlContent: `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Correo Personalizado</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            background-color: #f4f4f4;
            margin: 0;
            padding: 20px;
        }
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background: white;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        .header {
            background: linear-gradient(135deg, #1a237e 0%, #3949ab 100%);
            padding: 30px;
            text-align: center;
            color: white;
        }
        .content {
            padding: 30px;
            color: #333;
            line-height: 1.6;
        }
        .button {
            display: inline-block;
            padding: 12px 24px;
            background-color: #75963d;
            color: white;
            text-decoration: none;
            border-radius: 4px;
            font-weight: bold;
        }
        .footer {
            background-color: #f5f5f5;
            padding: 20px;
            text-align: center;
            color: #666;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <h1>¡Hola!</h1>
        </div>
        <div class="content">
            <h2>Este es un correo personalizado</h2>
            <p>Puedes editar este contenido HTML para crear diseños increíbles para tus correos.</p>
            <p>Utiliza CSS para personalizar colores, fuentes y disposición de los elementos.</p>
            <p style="text-align: center;">
                <a href="#" class="button">Botón de ejemplo</a>
            </p>
        </div>
        <div class="footer">
            <p>© 2023 Tu Empresa. Todos los derechos reservados.</p>
        </div>
    </div>
</body>
</html>`
    }));
  };

  return (
    <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
      <div
        className="card-header bg-gradient text-white py-3"
        style={{ background: 'linear-gradient(90deg, #0062E6, #33AEFF)' }}
      >
        <h5 className="card-title mb-0 fw-bold">Enviar HTML personalizado</h5>
        <p className="mb-0 small">Pega el código HTML generado y envíalo por correo</p>
      </div>
      
      <div className="card-body">
        <div className="d-flex justify-content-between mb-3">
          <button
            type="button"
            className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
            onClick={loadSampleHTML}
            >
            <Icon icon="mdi:code-json" className="me-2" />
            Cargar HTML de ejemplo
        </button>
          
          <button
            type="button"
            className="btn btn-outline-primary d-flex align-items-center justify-content-center"
            onClick={() => setPreviewMode(!previewMode)}
            >
            <Icon icon={previewMode ? "mdi:code-braces" : "mdi:eye"} className="me-2" />
            {previewMode ? 'Modo código' : 'Vista previa'}
        </button>
        </div>
        
        <form onSubmit={handleEmailSubmit}>
          <div className="row mb-3">
            <div className="col-md-6">
              <label htmlFor="emailTo" className="form-label fw-semibold">Destinatario *</label>
              <input
                type="email"
                className="form-control"
                id="emailTo"
                name="to"
                value={emailData.to}
                onChange={handleInputChange}
                placeholder="ejemplo@correo.com"
                required
              />
            </div>
            
            <div className="col-md-6">
              <label htmlFor="emailFromName" className="form-label fw-semibold">Nombre del remitente</label>
              <input
                type="text"
                className="form-control"
                id="emailFromName"
                name="fromName"
                value={emailData.fromName}
                onChange={handleInputChange}
                placeholder="Equipo Ananta"
              />
            </div>
          </div>
          
          <div className="mb-3">
            <label htmlFor="emailSubject" className="form-label fw-semibold">Asunto *</label>
            <input
              type="text"
              className="form-control"
              id="emailSubject"
              name="subject"
              value={emailData.subject}
              onChange={handleInputChange}
              placeholder="Asunto del correo"
              required
            />
          </div>
          
          <div className="mb-3">
            <label htmlFor="emailHtmlContent" className="form-label fw-semibold">
              Contenido HTML * 
              <span className="text-muted ms-2">(Pega el código HTML)</span>
            </label>
            
            {previewMode ? (
              <div 
                className="border rounded p-3 bg-light"
                style={{ minHeight: '300px', overflow: 'auto' }}
                dangerouslySetInnerHTML={{ __html: emailData.htmlContent }}
              />
            ) : (
              <textarea
                className="form-control font-monospace"
                id="emailHtmlContent"
                name="htmlContent"
                rows="15"
                value={emailData.htmlContent}
                onChange={handleInputChange}
                placeholder="<!DOCTYPE html><html>..."
                required
                style={{ fontSize: '14px' }}
              ></textarea>
            )}
          </div>
          
          <div className="alert alert-info"> {/* QUITAMOS d-flex del alert principal */}
  <div className="d-flex align-items-center"> {/* Este div mantiene icono y consejo en línea */}
    <Icon icon="mdi:information" className="me-2" />
    <strong>Consejo:</strong>
  </div>
  <div> {/* Este div se coloca automáticamente abajo */}
    Puedes generar HTML con IA y pegarlo directamente en este campo. 
    El componente mantendrá todos los estilos y estructura.
  </div>
</div>
          
          <div className="d-flex justify-content-between align-items-center mt-4">
            <div>
              {emailSent && (
                <div className="alert alert-success mb-0 py-2 d-flex align-items-center">
                <Icon icon="mdi:check-circle" className="me-2" />
                Correo enviado correctamente
                </div>
              )}
            </div>
            
            <button
            type="submit"
            className="btn btn-primary d-flex align-items-center justify-content-center"
            disabled={sendingEmail}
            >
            {sendingEmail ? (
                <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Enviando...
                </>
            ) : (
                <>
                <Icon icon="mdi:email-send" className="me-2" />
                Enviar correo HTML
                </>
            )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default HTMLSender;