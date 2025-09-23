'use client';

import { useState } from 'react';
import { ethers } from 'ethers';
import { createCompanyAction } from '@/app/actions';

/**
 * Componente CreateCompany
 * 
 * Utiliza una Server Action (`createCompanyAction`) para registrar una nueva empresa de forma segura.
 */
export default function CreateCompany() {
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!ethers.isAddress(address.trim())) {
      setError('La dirección de la empresa no es válida.');
      return;
    }
    if (!name) {
      setError('El nombre de la empresa es obligatorio.');
      return;
    }

    setLoading(true);

    try {
      // Llamada a la Server Action. Esta se ejecuta en el servidor.
      const result = await createCompanyAction(address, name);

      if (result.success) {
        setSuccess(`¡Empresa "${name}" creada exitosamente! Hash: ${result.hash}`);
        setAddress('');
        setName('');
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
      <h2 className="text-2xl font-bold mb-4 text-white">Registrar Nueva Empresa</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="company-address" className="block text-sm font-medium text-gray-300 mb-1">Dirección de la Empresa</label>
          <input
            id="company-address"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="0x..."
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />
        </div>
        <div className="mb-4">
          <label htmlFor="company-name" className="block text-sm font-medium text-gray-300 mb-1">Nombre de la Empresa</label>
          <input
            id="company-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Mi Tienda Web3"
            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300 disabled:bg-gray-500"
          disabled={loading}
        >
          {loading ? 'Registrando...' : 'Registrar Empresa'}
        </button>
      </form>
      {success && <p className="text-green-400 mt-4 text-sm break-words">{success}</p>}
      {error && <p className="text-red-400 mt-4 text-sm break-words">{error}</p>}
    </div>
  );
}
