import { ethers, Contract } from 'ethers';
import { ECOMMERCE_CONTRACT_ADDRESS } from '@/contracts';
import contractJson from '@/contracts/eCommerce.json';

// --- CONSTANTES Y TIPOS ---

// URL del nodo de blockchain. En este caso, una red local de Hardhat/Ganache.
const PROVIDER_URL = 'http://127.0.0.1:8545';

// Clave privada de la cuenta que usaremos para enviar transacciones (escribir en el contrato).
// IMPORTANTE: En una aplicación real, NUNCA se debe hardcodear una clave privada en el frontend.
// Esto es solo para fines educativos en un entorno de desarrollo local.
// La forma correcta es usar una billetera del navegador como MetaMask.
const DEPLOYER_PRIVATE_KEY = '0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80';

// El ABI (Application Binary Interface) del contrato, importado del archivo JSON.
// El ABI le dice a ethers.js qué funciones están disponibles en el contrato y cómo llamarlas.
const contractABI = contractJson.abi;

// --- INSTANCIAS DE CONEXIÓN ---

/**
 * El Provider es nuestra conexión de solo lectura a la blockchain.
 * No puede firmar transacciones, solo consultar el estado (leer datos).
 */
const provider = new ethers.JsonRpcProvider(PROVIDER_URL);

/**
 * El Signer (firmante) es una abstracción de una cuenta de Ethereum.
 * Lo creamos a partir de una clave privada y lo conectamos a un Provider.
 * El Signer se usa para enviar transacciones que modifican el estado de la blockchain (cuestan gas).
 */
const signer = new ethers.Wallet(DEPLOYER_PRIVATE_KEY, provider);

// --- INSTANCIAS DEL CONTRATO ---

/**
 * Contrato de solo lectura.
 * Se conecta usando solo el provider, por lo que solo puede llamar a funciones `view` y `pure`.
 * Útil para componentes que solo necesitan mostrar datos del contrato.
 */
export const eCommerceContractRO = new Contract(ECOMMERCE_CONTRACT_ADDRESS, contractABI, provider);

/**
 * Contrato de escritura.
 * Se conecta usando el signer, por lo que puede enviar transacciones que modifican el estado.
 * Se debe usar para funciones como `crearEmpresa` o `crearProducto`.
 */
export const eCommerceContractRW = new Contract(ECOMMERCE_CONTRACT_ADDRESS, contractABI, signer);

// --- FUNCIONES DE UTILIDAD (EJEMPLOS) ---

/**
 * Función de ejemplo para obtener el nombre de una empresa.
 * Muestra cómo usar la instancia de solo lectura del contrato.
 * @param empresaAddress La dirección de la empresa a consultar.
 * @returns El nombre de la empresa.
 */
export async function getEmpresa(empresaAddress: string): Promise<string> {
  try {
    const nombreEmpresa = await eCommerceContractRO.obtieneEmpresa(empresaAddress);
    return nombreEmpresa;
  } catch (error) {
    console.error("Error al obtener la empresa:", error);
    return "";
  }
}

/**
 * Función de ejemplo para obtener el balance de una dirección.
 * Muestra cómo usar el provider directamente.
 * @param address La dirección a consultar.
 * @returns El balance en Ether.
 */
export async function getBalance(address: string): Promise<string> {
    try {
        const balance = await provider.getBalance(address);
        // Convierte el balance de Wei (la unidad más pequeña) a Ether y lo formatea.
        return ethers.formatEther(balance);
    } catch (error) {
        console.error(`Error al obtener el balance de ${address}:`, error);
        return "0";
    }
}
