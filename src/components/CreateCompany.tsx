'use client';

import { useState } from 'react';
import { eCommerceContractRW } from '@/lib/web3Service';
import { ethers } from 'ethers';

/**
 * Componente CreateCompany
 * 
 * Permite a un usuario registrar una nueva empresa en el contrato inteligente.
 * Utiliza el estado de React para gestionar los datos del formulario y la retroalimentación al usuario.
 */
export default function CreateCompany() {
  // --- ESTADO DEL COMPONENTE ---
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // --- MANEJADOR DEL ENVÍO DEL FORMULARIO ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Reiniciar estados de retroalimentación
    setError('');
    setSuccess('');

    // Validación de la dirección de Ethereum
    if (!ethers.isAddress(address)) {
      setError('La dirección de la empresa no es válida.');
      return;
    }
    if (!name) {
      setError('El nombre de la empresa es obligatorio.');
      return;
    }

    setLoading(true);

    try {
      // --- INTERACCIÓN CON EL CONTRATO ---
      // Se llama a la función `crearEmpresa` del contrato de escritura (RW).
      console.log(`Enviando transacción para crear empresa: ${name} en ${address}`);
      const tx = await eCommerceContractRW.crearEmpresa(address, name);

      // Se espera a que la transacción sea minada y confirmada en la blockchain.
      console.log('Esperando confirmación de la transacción...');
      await tx.wait();

      // Transacción exitosa
      setSuccess(`¡Empresa "${name}" creada exitosamente! Hash: ${tx.hash}`);
      console.log('Transacción confirmada!');
      
      // Limpiar formulario
      setAddress('');
      setName('');

    } catch (err: any) {
      // --- MANEJO DE ERRORES ---
      console.error("Error al crear la empresa:", err);
      // Extraer un mensaje de error más legible si es posible
      const errorMessage = err.reason || err.message || 'Ocurrió un error desconocido.';
      setError(`Error en la transacción: ${errorMessage}`);
    } finally {
      // Asegurarse de que el estado de carga se desactive al final
      setLoading(false);
    }
  };

  // --- RENDERIZADO DEL COMPONENTE ---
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
      {/* --- ZONA DE RETROALIMENTACIÓN --- */}
      {success && <p className="text-green-400 mt-4 text-sm break-words">{success}</p>}
      {error && <p className="text-red-400 mt-4 text-sm break-words">{error}</p>}
    </div>
  );
}
