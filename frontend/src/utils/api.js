import axios from 'axios';

const API_URL = 'http://localhost:3333';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Функция для получения полного URL картинки
export const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  // Если путь уже полный URL, возвращаем как есть
  if (imagePath.startsWith('http')) return imagePath;
  // Иначе добавляем базовый URL бэкенда
  return `${API_URL}${imagePath.startsWith('/') ? imagePath : '/' + imagePath}`;
};

export const categoriesAPI = {
  getAll: () => api.get('/categories/all'),
  getById: (id) => api.get(`/categories/${id}`),
};

export const productsAPI = {
  getAll: () => api.get('/products/all'),
  getById: (id) => api.get(`/products/${id}`),
};

export const orderAPI = {
  send: (data) => api.post('/order/send', data),
};

export const saleAPI = {
  send: (data) => api.post('/sale/send', data),
};

export default api;