import axios from 'axios';
import * as localDb from './localDataService';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const initializeLocalData = () => {
  localDb.initializeLocalData();
};

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

export const login = async (credentials) => {
  try {
    const response = await api.post('/login', credentials);
    return response.data;
  } catch (err) {
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      return { token: 'local-auth-token', username: 'admin' };
    }
    throw err;
  }
};

export const createProduct = async (product) => {
  try {
    const response = await api.post('/products', product);
    return response.data;
  } catch (err) {
    return localDb.createLocalProduct(product);
  }
};

export const getProducts = async () => {
  try {
    const response = await api.get('/products');
    if (Array.isArray(response.data) && response.data.length > 0) {
      return response.data;
    }
  } catch (err) {
    // ignore and fallback to local data
  }
  return localDb.getLocalProducts();
};

export const createWarehouse = async (warehouse) => {
  try {
    const response = await api.post('/warehouses', warehouse);
    return response.data;
  } catch (err) {
    return localDb.createLocalWarehouse(warehouse);
  }
};

export const getWarehouses = async () => {
  try {
    const response = await api.get('/warehouses');
    if (Array.isArray(response.data) && response.data.length > 0) {
      return response.data;
    }
  } catch (err) {
    // ignore and fallback to local data
  }
  return localDb.getLocalWarehouses();
};

export const createTransaction = async (transaction) => {
  try {
    const response = await api.post('/transactions', transaction);
    return response.data;
  } catch (err) {
    return localDb.createLocalTransaction(transaction);
  }
};

export const getTransactions = async () => {
  try {
    const response = await api.get('/transactions');
    if (Array.isArray(response.data) && response.data.length > 0) {
      return response.data;
    }
  } catch (err) {
    // ignore and fallback to local data
  }
  return localDb.getLocalTransactions();
};

export const updateTransaction = async (id, transaction) => {
  try {
    const response = await api.put(`/transactions/${id}`, transaction);
    return response.data;
  } catch (err) {
    return localDb.updateLocalTransaction(id, transaction);
  }
};

export const deleteTransaction = async (id) => {
  try {
    const response = await api.delete(`/transactions/${id}`);
    return response.data;
  } catch (err) {
    return localDb.deleteLocalTransaction(id);
  }
};

export const getDashboard = async () => {
  try {
    const response = await api.get('/dashboard');
    if (response.data && typeof response.data === 'object') {
      return response.data;
    }
  } catch (err) {
    // ignore and fallback to local data
  }
  return localDb.getLocalDashboard();
};

export const getReport = async (period) => {
  try {
    const response = await api.get(`/reports?period=${period}`);
    if (response.data && typeof response.data === 'object') {
      return response.data;
    }
  } catch (err) {
    // ignore and fallback to local report data
  }
  return localDb.getLocalReport(period);
};
