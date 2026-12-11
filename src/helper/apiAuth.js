import axios from "axios";

// Manda la sesión del dashboard (el token de /auth/login) en cada llamada al servidor.
// Si el servidor responde 401 (sesión vencida o inválida), cierra la sesión y regresa a /sign-in.

const API = import.meta.env.VITE_API_URL || "";

const esDelServidor = (url) => typeof url === "string" && API && url.startsWith(API);
const esLogin = (url) => typeof url === "string" && url.includes("/auth/login");

const tokenGuardado = () => localStorage.getItem("token");

const cerrarSesion = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  if (window.location.pathname !== "/sign-in") {
    window.location.assign("/sign-in");
  }
};

let instalado = false;

export function instalarSesionEnPeticiones() {
  if (instalado) return;
  instalado = true;

  axios.interceptors.request.use((config) => {
    const token = tokenGuardado();
    if (token && esDelServidor(config.url)) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  axios.interceptors.response.use(
    (respuesta) => respuesta,
    (error) => {
      const url = error?.config?.url;
      if (error?.response?.status === 401 && esDelServidor(url) && !esLogin(url)) {
        cerrarSesion();
      }
      return Promise.reject(error);
    }
  );
}

// Igual que fetch, pero con la sesión. Para las pantallas que usan fetch en vez de axios.
export async function authFetch(url, opciones = {}) {
  const token = tokenGuardado();
  const headers = new Headers(opciones.headers || {});
  if (token && esDelServidor(url)) headers.set("Authorization", `Bearer ${token}`);
  const respuesta = await fetch(url, { ...opciones, headers });
  if (respuesta.status === 401 && esDelServidor(url) && !esLogin(url)) cerrarSesion();
  return respuesta;
}
