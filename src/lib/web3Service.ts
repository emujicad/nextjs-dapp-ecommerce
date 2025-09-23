import { ethers, Contract } from 'ethers';
import { ECOMMERCE_CONTRACT_ADDRESS } from '@/contracts';
import contractJson from '@/contracts/eCommerce.json';

// --- CONSTANTES Y TIPOS ---

// URL del nodo de blockchain. Se lee de una variable de entorno para mayor seguridad y flexibilidad.
// Nota: Las variables de entorno NEXT_PUBLIC_* son accesibles en el cliente.
// Como este servicio puede ser usado en componentes de cliente, usamos el prefijo.
const PROVIDER_URL = process.env.NEXT_PUBLIC_PROVIDER_URL || 'http://127.0.0.1:8545';

// El ABI (Application Binary Interface) del contrato.
const contractABI = contractJson.abi;

// --- INSTANCIA DE CONEXIÓN ---

/**
 * El Provider es nuestra conexión de solo lectura a la blockchain.
 */
const provider = new ethers.JsonRpcProvider(PROVIDER_URL);

// --- INSTANCIA DEL CONTRATO ---

/**
 * Contrato de solo lectura (Read-Only).
 * Se conecta usando solo el provider, por lo que solo puede llamar a funciones `view` y `pure`.
 * Es seguro de usar en el lado del cliente para mostrar datos del contrato.
 */
export const eCommerceContractRO = new Contract(ECOMMERCE_CONTRACT_ADDRESS, contractABI, provider);

// --- FUNCIONES DE UTILIDAD ---

/**
 * Obtiene el balance de una dirección.
 * @param address La dirección a consultar.
 * @returns El balance en Ether.
 */
export async function getBalance(address: string): Promise<string> {
    try {
        const balance = await provider.getBalance(address);
        return ethers.formatEther(balance);
    } catch (error) {
        console.error(`Error al obtener el balance de ${address}:`, error);
        return "0";
    }
}
