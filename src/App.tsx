import React, { useEffect, useState } from 'react';
import * as productService from './services/product.service'; 
import { type  Product } from './services/product.service';

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [editingId, setEditingId] = useState<number | null>(null);

  // 1. Cargar productos al iniciar
  const loadProducts = async () => {
    const data = await productService.getProducts();
    setProducts(data);
  };

  useEffect(() => { loadProducts(); }, []);

  // 2. Crear o Editar
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      await productService.updateProduct(editingId, { name, price });
    } else {
      await productService.createProduct({ name, price });
    }
    // Limpiar y refrescar
    setName(''); setPrice(0); setEditingId(null);
    loadProducts();
  };

  // 3. Eliminar
  const handleDelete = async (id: number) => {
    await productService.deleteProduct(id);
    loadProducts();
  };

  // 4. Preparar edición
  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setName(p.name);
    setPrice(p.price);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Gestión de Productos</h1>

      {/* FORMULARIO */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '15px' }}>
        <h3>{editingId ? 'Editar Producto' : 'Nuevo Producto'}</h3>
        <input 
          placeholder="Nombre" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
        <input 
          type="number" 
          placeholder="Precio" 
          value={price} 
          onChange={(e) => setPrice(Number(e.target.value))} 
          required 
        />
        <button type="submit">{editingId ? 'Actualizar' : 'Guardar'}</button>
        {editingId && <button onClick={() => {setEditingId(null); setName(''); setPrice(0);}}>Cancelar</button>}
      </form>

      {/* LISTA */}
      <table border={1} style={{ width: '100%', textAlign: 'left' }}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.price}€</td>
              <td>
                <button onClick={() => startEdit(p)}>Editar</button>
                <button onClick={() => handleDelete(p.id)} style={{ color: 'red' }}>Borrar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductsPage;
