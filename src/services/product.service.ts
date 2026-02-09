import api from './api';

export interface Product {
  id: number;
  name: string;
  price: number;
}

export const getProducts = async (): Promise<Product[]> => {
  const response = await api.get<Product[]>('/products');
  return response.data;
};

// Crear un producto (CREATE)
export const createProduct = async (product: Omit<Product, 'id'>): Promise<Product> => {
  const response = await api.post<Product>('/products', product);
  return response.data;
};

// Actualizar un producto (UPDATE)
export const updateProduct = async (id: number, product: Partial<Product>): Promise<Product> => {
  const response = await api.patch<Product>(`/products/${id}`, product);
  return response.data;
};

// Eliminar un producto (DELETE)
export const deleteProduct = async (id: number): Promise<void> => {
  await api.delete(`/products/${id}`);
};