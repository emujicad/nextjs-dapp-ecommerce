'use client';

import { useState } from 'react';
import { eCommerceContractRO } from '@/lib/web3Service';
import { ethers } from 'ethers';

// --- TIPOS DE DATOS ---
interface Product {
  id: number;
  name: string;
  price: string; // Precio formateado en ETH
}

/**
 * Componente ProductList
 * 
 * Muestra los productos de una empresa específica.
 * Debido a una limitación del contrato (no hay una función para obtener el número total de productos),
 * este componente busca productos secuencialmente por ID hasta que no encuentra más.
 */
export default function ProductList() {
  // --- ESTADO DEL COMPONENTE ---
  const [companyAddress, setCompanyAddress] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // --- MANEJADOR DE LA BÚSQUEDA ---
  const handleFetchProducts = async () => {
    // Reiniciar estados
    setError('');
    setProducts([]);

    if (!ethers.isAddress(companyAddress)) {
      setError('La dirección de la empresa no es válida.');
      return;
    }

    setLoading(true);

    try {
      const foundProducts: Product[] = [];
      // Límite para evitar bucles infinitos en caso de error.
      const searchLimit = 20; 

      // --- LÓGICA DE BÚSQUEDA SECUENCIAL ---
      // Se itera desde el ID 0 hacia arriba, llamando a `obtieneProducto`.
      // Si el nombre del producto devuelto está vacío, asumimos que no hay más productos.
      for (let i = 0; i < searchLimit; i++) {
        console.log(`Buscando producto con ID: ${i} para la empresa ${companyAddress}`);
        const product = await eCommerceContractRO.obtieneProducto(companyAddress, i);
        
        // `obtieneProducto` devuelve un struct con `name` y `precio`.
        // Si el nombre está vacío, el producto no existe en ese ID.
        if (product.name) {
          foundProducts.push({
            id: i,
            name: product.name,
            price: ethers.formatEther(product.precio) // Convertir de wei a ETH
          });
        }
      }

      if (foundProducts.length === 0) {
        setError('No se encontraron productos para esta empresa o la empresa no existe.');
      }

      setProducts(foundProducts);

    } catch (err: any) {
      console.error("Error al buscar productos:", err);
      const errorMessage = err.reason || err.message || 'Ocurrió un error desconocido.';
      setError(`Error: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  // --- RENDERIZADO DEL COMPONENTE ---
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-white">Listar Productos de Empresa</h2>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={companyAddress}
          onChange={(e) => setCompanyAddress(e.target.value)}
          placeholder="0x... de la empresa"
          className="flex-grow bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
        <button
          onClick={handleFetchProducts}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-md transition duration-300 disabled:bg-gray-500"
          disabled={loading}
        >
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </div>

      {error && <p className="text-red-400 mt-4 text-sm">{error}</p>}

      <div className="mt-6 space-y-4">
        {products.length > 0 ? (
          products.map((p) => (
            <div key={p.id} className="bg-gray-700 p-4 rounded-md flex justify-between items-center">
              <div>
                <p className="font-bold text-white">{p.name} (ID: {p.id})</p>
              </div>
              <p className="font-mono text-cyan-400">{p.price} ETH</p>
            </div>
          ))
        ) : (
          !loading && !error && <p className="text-gray-400 text-center">Ingrese una dirección de empresa para buscar sus productos.</p>
        )}
      </div>
    </div>
  );
}
