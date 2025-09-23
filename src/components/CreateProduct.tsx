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
      // Llamada a la Server Action
      const result = await createProductAction(companyAddress, productId, name, price, image);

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
        {/* ... (form inputs) ... */}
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
