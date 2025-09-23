'use server';

import { ethers, Contract } from 'ethers';
import { ECOMMERCE_CONTRACT_ADDRESS } from '@/contracts';
import contractJson from '@/contracts/eCommerce.json';

// Esta función auxiliar solo se ejecuta en el servidor.
function getWriteableContract() {
    // Leemos las variables de entorno de forma segura en el servidor.
    const providerUrl = process.env.PROVIDER_URL;
    const privateKey = process.env.DEPLOYER_PRIVATE_KEY;

    if (!providerUrl || !privateKey) {
        throw new Error('Las variables de entorno PROVIDER_URL y DEPLOYER_PRIVATE_KEY son obligatorias.');
    }

    const provider = new ethers.JsonRpcProvider(providerUrl);
    const signer = new ethers.Wallet(privateKey, provider);
    const contract = new Contract(ECOMMERCE_CONTRACT_ADDRESS, contractJson.abi, signer);
    
    return contract;
}

/**
 * Server Action para crear una nueva empresa.
 * @param address La dirección de la nueva empresa.
 * @param name El nombre de la nueva empresa.
 * @returns Un objeto con el hash de la transacción o un mensaje de error.
 */
export async function createCompanyAction(address: string, name: string) {
    try {
        const contract = getWriteableContract();
        const tx = await contract.crearEmpresa(address, name);
        await tx.wait(); // Esperar a que la transacción sea minada
        return { success: true, hash: tx.hash };
    } catch (err: any) {
        console.error("Error en createCompanyAction:", err);
        return { success: false, error: err.reason || err.message || 'Error desconocido.' };
    }
}

/**
 * Server Action para crear un nuevo producto.
 * @returns Un objeto con el hash de la transacción o un mensaje de error.
 */
export async function createProductAction(companyAddress: string, productId: string, name: string, price: string, image: string) {
    try {
        const contract = getWriteableContract();
        const priceInWei = ethers.parseEther(price);
        const tx = await contract.crearProducto(
            companyAddress,
            productId,
            name,
            priceInWei,
            image || 'default_image_url'
        );
        await tx.wait();
        return { success: true, hash: tx.hash };
    } catch (err: any) {
        console.error("Error en createProductAction:", err);
        return { success: false, error: err.reason || err.message || 'Error desconocido.' };
    }
}
