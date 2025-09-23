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
