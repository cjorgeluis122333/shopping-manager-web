import axios, { AxiosInstance } from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

let api: AxiosInstance;

export const initializeApi = (token?: string) => {
  api = axios.create({
    baseURL: API_URL,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });

  // Interceptor para manejar errores
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        // Token expirado
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );

  return api;
};

export const getApi = () => {
  if (!api) {
    initializeApi();
  }
  return api;
};

// Auth endpoints
export const authApi = {
  login: (username: string, password: string) =>
    getApi().post('/auth/login', { username, password }),

  register: (username: string, password: string, nombreCompleto: string, rol: string, idTienda: number) =>
    getApi().post('/auth/register', {
      username,
      password,
      nombreCompleto,
      rol,
      idTienda,
    }),

  refreshToken: (token: string) =>
    getApi().post('/auth/refresh-token', { token }),

  logout: () =>
    getApi().post('/auth/logout'),
};

// Tienda endpoints
export const tiendaApi = {
  getAll: () => getApi().get('/tiendas'),

  getById: (id: number) => getApi().get(`/tiendas/${id}`),

  create: (data: any) => getApi().post('/tiendas', data),

  update: (id: number, data: any) => getApi().put(`/tiendas/${id}`, data),

  delete: (id: number) => getApi().delete(`/tiendas/${id}`),

  getByEmpleado: () => getApi().get('/tiendas/empleado/mis-tiendas'),
};

// Producto endpoints
export const productoApi = {
  getByTienda: (tiendaId: number) => getApi().get(`/productos/tienda/${tiendaId}`),

  getById: (id: number) => getApi().get(`/productos/${id}`),

  create: (data: any) => getApi().post('/productos', data),

  update: (id: number, data: any) => getApi().put(`/productos/${id}`, data),

  delete: (id: number) => getApi().delete(`/productos/${id}`),
};

// Venta endpoints
export const ventaApi = {
  create: (data: any) => getApi().post('/ventas', data),

  getByTienda: (tiendaId: number) => getApi().get(`/ventas/tienda/${tiendaId}`),

  getByDateRange: (tiendaId: number, startDate: string, endDate: string) =>
    getApi().get(`/ventas/tienda/${tiendaId}/rango`, {
      params: { startDate, endDate },
    }),

  generateReport: (tiendaId: number, startDate: string, endDate: string) =>
    getApi().get(`/ventas/tienda/${tiendaId}/reporte`, {
      params: { startDate, endDate },
    }),

  generateFakeReport: (tiendaId: number, startDate: string, endDate: string, inflationPercent: number) =>
    getApi().get(`/ventas/tienda/${tiendaId}/reporte-falso`, {
      params: { startDate, endDate, inflationPercent },
    }),
};

// Contacto endpoints
export const contactoApi = {
  getByTienda: (tiendaId: number) => getApi().get(`/contactos/tienda/${tiendaId}`),

  create: (data: any) => getApi().post('/contactos', data),

  update: (id: number, data: any) => getApi().put(`/contactos/${id}`, data),

  delete: (id: number) => getApi().delete(`/contactos/${id}`),
};
