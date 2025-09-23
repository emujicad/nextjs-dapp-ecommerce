'use client';

import { useState } from 'react';
import { ethers } from 'ethers';
import { createProductAction } from '@/app/actions';

/**
 * Componente CreateProduct
 * 
 * Utiliza una Server Action (`createProductAction`) para añadir un nuevo producto de forma segura.
 */
export default function CreateProduct() {
  const [companyAddress, setCompanyAddress] = useState('');
  const [productId, setProductId] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!ethers.isAddress(companyAddress.trim())) {
      setError('La dirección de la empresa no es válida.');
      return;
    }
    if (!name || !productId || !price) {
      setError('Los campos ID, Nombre y Precio son obligatorios.');
      return;
    }

    setLoading(true);

    try {
      const result = await createProductAction(companyAddress.trim(), productId, name, price, image);

      if (result.success) {
        setSuccess(`¡Producto "${name}" creado exitosamente! Hash: ${result.hash}`);
        setCompanyAddress('');
        setProductId('');
        setName('');
        setPrice('');
        setImage('');
      } else {
        setError(`Error en la transacción: ${result.error}`);
      }

    } catch (err: any) {
      console.error("Error al llamar a la server action:", err);
      setError('Ocurrió un error en el cliente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-white">Añadir Nuevo Producto</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="prod-company-address" className="block text-sm font-medium text-gray-300 mb-1">Dirección de la Empresa</label>
          <input
            id="prod-company-address"
            type="text"
            value={companyAddress}
            onChange={(e) => setCompanyAddress(e.target.value)}
            placeholder="0x... de la empresa dueña"
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="product-id" className="block text-sm font-medium text-gray-300 mb-1">ID del Producto</label>
            <input
              id="product-id"
              type="number"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              placeholder="1"
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            />
          </div>
          <div>
            <label htmlFor="product-price" className="block text-sm font-medium text-gray-300 mb-1">Precio (ETH)</label>
            <input
              id="product-price"
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0.01"
              className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-blue-500"
              disabled={loading}
            />
          </div>
        </div>
        <div className="mb-4">
          <label htmlFor="product-name" className="block text-sm font-medium text-gray-300 mb-1">Nombre del Producto</label>
          <input
            id="product-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Mi Producto Increíble"
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="product-image" className="block text-sm font-medium text-gray-300 mb-1">URL de la Imagen (Opcional)</label>
          <input
            id="product-image"
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://example.com/imagen.png"
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition duration-300 disabled:bg-gray-500"
          disabled={loading}
        >
          {loading ? 'Añadiendo...' : 'Añadir Producto'}
        </button>
      </form>
      {success && <p className="text-green-400 mt-4 text-sm break-words">{success}</p>}
      {error && <p className="text-red-400 mt-4 text-sm break-words">{error}</p>}
    </div>
  );
}