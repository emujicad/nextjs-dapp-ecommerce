# Contexto del Proyecto: dApp E-Commerce

Este archivo contiene un volcado completo del estado del proyecto para poder reanudar el trabajo en una sesión futura.

## 1. Requisitos Iniciales

Se solicitó el desarrollo de una dApp de E-Commerce usando React (Next.js) para interactuar con un contrato inteligente de Solidity. 

**Funcionalidades Requeridas:**
1. Dar de alta una empresa.
2. Dar de alta artículos en una empresa.
3. Listar productos de una empresa.

**Detalles de la Blockchain:**
- **URL del Nodo:** `http://127.0.0.1:8545`
- **Dirección del Contrato:** `0x5FbDB2315678afecb367f032d93F642f64180aa3`
- **Dirección del Desplegador/Firmante:** `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
- **Clave Privada del Firmante:** `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

### Código del Contrato Inteligente (eCommerce.sol)

```solidity
// SPDX-License-Identifier: GPL-3.0

pragma solidity >=0.8.2 <0.9.0;

contract eCommerce {

    struct producto {
        string name;
        uint256 precio;
        string imagen;
    }

    struct factura {
        uint256 fecha;
        address direccionCliente;
    }

    struct cliente {
        uint256 comprasTotales;
    }

    mapping(address => string) public empresas;
    mapping(address => mapping(uint256 => producto)) public productos;
    mapping(address => mapping(uint256 => factura)) public facturas;
    mapping(address => mapping(address => cliente)) public clientes;

    function crearEmpresa (address _direccionEmpresa, string memory _nombreEmpresa) public {
        empresas[_direccionEmpresa] = _nombreEmpresa;
    }

    function obtieneEmpresa (address _direccionEmpresa) public view returns (string memory){
        return empresas[_direccionEmpresa];
    }

    function crearProducto (address _direccionEmpresa, uint256 _idProducto, string memory _nombreProducto, uint256 _precioProdcuto, string memory _image) public {
        producto memory p = producto(_nombreProducto, _precioProdcuto, _image);
        productos[_direccionEmpresa][_idProducto] = p;
    }

    function obtieneProducto (address _direccionEmpresa, uint256 _idProducto) public view returns (string memory name , uint256 precio){
        producto memory p = productos[_direccionEmpresa][_idProducto];
        return (p.name, p.precio);
    }

    function crearFactura (address _direccionEmpresa, address _direccionCliente, uint256 _idFactura) public {
        uint256 _localTime = block.timestamp;
        factura memory f = factura(_localTime, _direccionCliente);
        facturas[_direccionEmpresa][_idFactura] = f;
    }

    function obtieneFactura (address _direccionEmpresa, uint256 _idFactura) public view returns (uint256 fecha , address direccionCliente){
        factura memory f = facturas[_direccionEmpresa][_idFactura];
        return (f.fecha, f.direccionCliente);
    }
}
```

---

## 2. Estado Final del Proyecto

A continuación se muestra el contenido de los archivos clave en el momento de la finalización.

### `README.md`

```markdown
# dApp E-Commerce con Next.js

Este es un proyecto de una aplicación descentralizada (dApp) para una plataforma de comercio electrónico, construido con Next.js, TypeScript, Ethers.js y Tailwind CSS.

## Descripción

La dApp interactúa con un contrato inteligente en la blockchain de Ethereum para gestionar empresas y productos. Este proyecto está diseñado con fines educativos para aprender sobre el desarrollo Web3, la interacción con contratos inteligentes y la construcción de interfaces de usuario para aplicaciones descentralizadas.

## Funcionalidades Implementadas

*   **Registro de Empresas:** Un formulario para dar de alta nuevas empresas en la plataforma, enviando una transacción a la función `crearEmpresa` del contrato inteligente.
*   **Registro de Productos:** Un formulario para añadir nuevos productos al catálogo de una empresa existente. La transacción se envía a la función `crearProducto`, asociando el producto a la empresa correcta.
*   **Listado de Productos:** Una interfaz que permite a los usuarios introducir la dirección de una empresa y ver una lista de sus productos. La dApp consulta el contrato para obtener los detalles de cada producto (nombre y precio).

## Para Empezar

1.  **Requisitos Previos:**
    *   Node.js y npm instalados.
    *   Un nodo local de Ethereum (como Hardhat o Ganache) corriendo en `http://127.0.0.1:8545`.
    *   El contrato inteligente de eCommerce desplegado en la dirección `0x5FbDB2315678afecb367f032d93F642f64180aa3`.
    *   La cuenta del firmante (`0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`) debe tener ETH de prueba para pagar el gas de las transacciones.

2.  **Instalar Dependencias:**
    ```bash
    npm install
    ```

3.  **Ejecutar el Servidor de Desarrollo:**
    ```bash
    npm run dev
    ```

Abra [http://localhost:3000](http://localhost:3000) en su navegador para ver la aplicación.
```

### `TODO.md` (Mejoras Futuras)

```markdown
# Proyecto dApp E-Commerce: Mejoras Futuras

Todas las tareas de implementación inicial han sido completadas. Este archivo se mantiene para documentar posibles mejoras futuras para el proyecto.

## Sugerencias de Mejora

- **Contrato Inteligente:**
  - **Listado de Productos:** El contrato actual no permite listar todos los productos de una empresa fácilmente. Una mejora sería añadir un contador de productos por empresa y una función que devuelva un array de IDs de productos o los productos mismos.
  - **Eventos:** Emitir eventos en el contrato para `crearEmpresa` y `crearProducto`. Esto permite que la interfaz de usuario "escuche" estos eventos y se actualice automáticamente sin necesidad de recargar la página.
- **Frontend:**
  - **Gestión de Estado:** Para una aplicación más compleja, considerar el uso de una librería de gestión de estado como Zustand o Redux Toolkit.
  - **Notificaciones:** Usar una librería como `react-toastify` para mostrar notificaciones más amigables al usuario.
```

### `package.json`

```json
{
  "name": "nextjs-dapp-ecommerce",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "ethers": "^6.15.0",
    "next": "15.5.4",
    "react": "19.1.0",
    "react-dom": "19.1.0"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "15.5.4",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
```

### `src/contracts/index.ts`

```typescript
export const ECOMMERCE_CONTRACT_ADDRESS = '0x5FbDB2315678afecb367f032d93F642f64180aa3';
```

### `src/contracts/eCommerce.json` (ABI)

```json
{
  "abi": [
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_direccionEmpresa",
          "type": "address"
        },
        {
          "internalType": "string",
          "name": "_nombreEmpresa",
          "type": "string"
        }
      ],
      "name": "crearEmpresa",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_direccionEmpresa",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "_idProducto",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "_nombreProducto",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "_precioProdcuto",
          "type": "uint256"
        },
        {
          "internalType": "string",
          "name": "_image",
          "type": "string"
        }
      ],
      "name": "crearProducto",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_direccionEmpresa",
          "type": "address"
        },
        {
          "internalType": "uint256",
          "name": "_idProducto",
          "type": "uint256"
        }
      ],
      "name": "obtieneProducto",
      "outputs": [
        {
          "internalType": "string",
          "name": "name",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "precio",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    }
  ]
}
```

### `.env.example`

```
# URL del proveedor de Ethereum (nodo local)
PROVIDER_URL="http://127.0.0.1:8545"

# Clave privada de la cuenta para firmar transacciones.
# ¡NUNCA COMPARTAS ESTE VALOR!
DEPLOYER_PRIVATE_KEY=""
```

### `src/lib/web3Service.ts` (Solo Lectura)

```typescript
import { ethers, Contract } from 'ethers';
import { ECOMMERCE_CONTRACT_ADDRESS } from '@/contracts';
import contractJson from '@/contracts/eCommerce.json';

const PROVIDER_URL = process.env.NEXT_PUBLIC_PROVIDER_URL || 'http://127.0.0.1:8545';
const contractABI = contractJson.abi;

const provider = new ethers.JsonRpcProvider(PROVIDER_URL);

export const eCommerceContractRO = new Contract(ECOMMERCE_CONTRACT_ADDRESS, contractABI, provider);
```

### `src/app/actions.ts` (Server Actions para Escritura)

```typescript
'use server';

import { ethers, Contract } from 'ethers';
import { ECOMMERCE_CONTRACT_ADDRESS } from '@/contracts';
import contractJson from '@/contracts/eCommerce.json';

function getWriteableContract() {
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

export async function createCompanyAction(address: string, name: string) {
    try {
        const contract = getWriteableContract();
        const tx = await contract.crearEmpresa(address, name);
        await tx.wait();
        return { success: true, hash: tx.hash };
    } catch (err: any) {
        return { success: false, error: err.reason || err.message || 'Error desconocido.' };
    }
}

export async function createProductAction(companyAddress: string, productId: string, name: string, price: string, image: string) {
    try {
        const contract = getWriteableContract();
        const priceInWei = ethers.parseEther(price);
        const tx = await contract.crearProducto(companyAddress, productId, name, priceInWei, image || 'default_image_url');
        await tx.wait();
        return { success: true, hash: tx.hash };
    } catch (err: any) {
        return { success: false, error: err.reason || err.message || 'Error desconocido.' };
    }
}
```

### `src/components/CreateCompany.tsx` (Actualizado)

```typescript
'use client';

import { useState } from 'react';
import { ethers } from 'ethers';
import { createCompanyAction } from '@/app/actions';

export default function CreateCompany() {
  // ... (state management) ...

  const handleSubmit = async (e: React.FormEvent) => {
    // ... (validations) ...
    setLoading(true);
    try {
      const result = await createCompanyAction(address, name);
      if (result.success) {
        setSuccess(`¡Empresa "${name}" creada exitosamente! Hash: ${result.hash}`);
        // ... (clear form) ...
      } else {
        setError(`Error en la transacción: ${result.error}`);
      }
    } catch (err: any) {
      setError('Ocurrió un error en el cliente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    // ... (JSX form) ...
  );
}
```

### `src/app/page.tsx`

```typescript
import CreateCompany from '@/components/CreateCompany';
import CreateProduct from '@/components/CreateProduct';
import ProductList from '@/components/ProductList';

export default function HomePage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-12">
        Plataforma E-Commerce Descentralizada
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <CreateCompany />
          <CreateProduct />
        </div>
        <div className="space-y-8">
          <ProductList />
        </div>
      </div>
    </main>
  );
}
```

### `src/components/CreateCompany.tsx`

```typescript
'use client';

import { useState } from 'react';
import { eCommerceContractRW } from '@/lib/web3Service';
import { ethers } from 'ethers';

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
      const tx = await eCommerceContractRW.crearEmpresa(address, name);
      await tx.wait();
      setSuccess(`¡Empresa "${name}" creada exitosamente! Hash: ${tx.hash}`);
      setAddress('');
      setName('');
    } catch (err: any) {
      const errorMessage = err.reason || err.message || 'Ocurrió un error desconocido.';
      setError(`Error en la transacción: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-white">Registrar Nueva Empresa</h2>
      {/* ... (form content) ... */}
    </div>
  );
}
```

### `src/components/CreateProduct.tsx`

```typescript
'use client';

import { useState } from 'react';
import { eCommerceContractRW } from '@/lib/web3Service';
import { ethers } from 'ethers';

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
    // ... (validations) ...
    setLoading(true);
    try {
      const priceInWei = ethers.parseEther(price);
      const tx = await eCommerceContractRW.crearProducto(
        companyAddress,
        productId,
        name,
        priceInWei,
        image || 'default_image_url'
      );
      await tx.wait();
      setSuccess(`¡Producto "${name}" creado exitosamente! Hash: ${tx.hash}`);
      // ... (clear form) ...
    } catch (err: any) {
      // ... (error handling) ...
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-white">Añadir Nuevo Producto</h2>
      {/* ... (form content) ... */}
    </div>
  );
}
```

### `src/components/ProductList.tsx`

```typescript
'use client';

import { useState } from 'react';
import { eCommerceContractRO } from '@/lib/web3Service';
import { ethers } from 'ethers';

interface Product {
  id: number;
  name: string;
  price: string;
}

export default function ProductList() {
  const [companyAddress, setCompanyAddress] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFetchProducts = async () => {
    // ... (reset states & validation) ...
    setLoading(true);
    try {
      const foundProducts: Product[] = [];
      const searchLimit = 20;

      for (let i = 0; i < searchLimit; i++) {
        const product = await eCommerceContractRO.obtieneProducto(companyAddress, i);
        if (product.name) {
          foundProducts.push({
            id: i,
            name: product.name,
            price: ethers.formatEther(product.precio)
          });
        }
      }

      if (foundProducts.length === 0) {
        setError('No se encontraron productos para esta empresa o la empresa no existe.');
      }
      setProducts(foundProducts);
    } catch (err: any) {
      // ... (error handling) ...
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-white">Listar Productos de Empresa</h2>
      {/* ... (form and list rendering) ... */}
    </div>
  );
}
```
