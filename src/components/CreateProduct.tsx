'use client';

import { useState } from 'react';
import { eCommerceContractRW } from '@/lib/web3Service';
import { ethers } from 'ethers';

/**
 * Componente CreateProduct
 * 
 * Permite añadir un nuevo producto al catálogo de una empresa existente en el contrato.
 */
export default function CreateProduct() {
  // --- ESTADO DEL COMPONENTE ---
  const [companyAddress, setCompanyAddress] = useState('');
  const [productId, setProductId] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // --- MANEJADOR DEL ENVÍO DEL FORMULARIO ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // --- VALIDACIONES ---
    if (!ethers.isAddress(companyAddress)) {
      setError('La dirección de la empresa no es válida.');
      return;
    }
    if (!name || !productId || !price) {
      setError('Los campos ID, Nombre y Precio son obligatorios.');
      return;
    }

    setLoading(true);

    try {
      // Convertir precio a la unidad más pequeña (wei)
      const priceInWei = ethers.parseEther(price);

      // --- INTERACCIÓN CON EL CONTRATO ---
      console.log(`Enviando transacción para crear producto: ${name}`);
      const tx = await eCommerceContractRW.crearProducto(
        companyAddress,
        productId,
        name,
        priceInWei,
        image || 'default_image_url' // Usar un valor por defecto si la imagen está vacía
      );

      console.log('Esperando confirmación de la transacción...');
      await tx.wait();

      setSuccess(`¡Producto "${name}" creado exitosamente! Hash: ${tx.hash}`);
      console.log('Transacción confirmada!');

      // Limpiar formulario
      setCompanyAddress('');
      setProductId('');
      setName('');
      setPrice('');
      setImage('');

    } catch (err: any) {
      console.error("Error al crear el producto:", err);
      const errorMessage = err.reason || err.message || 'Ocurrió un error desconocido.';
      setError(`Error en la transacción: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  // --- RENDERIZADO DEL COMPONENTE ---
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
