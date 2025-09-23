### **Prompt Completo para Recrear dApp E-Commerce desde Cero**

**1. Objetivo del Proyecto**

Desarrolla una aplicación web descentralizada (dApp) completa para una plataforma de E-Commerce. La aplicación debe ser construida con Next.js y debe interactuar con un contrato inteligente de Solidity proporcionado. El proyecto debe ser robusto, seguro y estar bien documentado, idealmente para alguien que está aprendiendo sobre desarrollo Web3.

**2. Stack Tecnológico**

*   **Framework:** Next.js (usando el App Router).
*   **Lenguaje:** TypeScript.
*   **Estilos:** Tailwind CSS.
*   **Librería Web3:** Ethers.js (v6).
*   **Control de Versiones:** Git.

**3. Detalles del Contrato Inteligente y Blockchain**

La dApp se conectará a un contrato inteligente ya desplegado en una red local.

*   **Código del Contrato (`eCommerce.sol`):**
    ```solidity
    // SPDX-License-Identifier: GPL-3.0
    pragma solidity >=0.8.2 <0.9.0;

    contract eCommerce {
        struct producto {
            string name;
            uint256 precio;
            string imagen;
        }
        mapping(address => string) public empresas;
        mapping(address => mapping(uint256 => producto)) public productos;

        function crearEmpresa (address _direccionEmpresa, string memory _nombreEmpresa) public {
            empresas[_direccionEmpresa] = _nombreEmpresa;
        }

        function crearProducto (address _direccionEmpresa, uint256 _idProducto, string memory _nombreProducto, uint256 _precioProdcuto, string memory _image) public {
            producto memory p = producto(_nombreProducto, _precioProdcuto, _image);
            productos[_direccionEmpresa][_idProducto] = p;
        }

        function obtieneProducto (address _direccionEmpresa, uint256 _idProducto) public view returns (string memory name , uint256 precio){
            producto memory p = productos[_direccionEmpresa][_idProducto];
            return (p.name, p.precio);
        }
    }
    ```

*   **Parámetros de Conexión:**
    *   **URL del Nodo (Provider):** `http://127.0.0.1:8545`
    *   **Dirección del Contrato:** `0x5FbDB2315678afecb367f032d93F642f64180aa3`
    *   **Clave Privada del Firmante:** `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

**4. Funcionalidades Requeridas**

Se debe crear una interfaz de usuario web para las siguientes funcionalidades:
1.  **Crear Empresa:** Un formulario para registrar una nueva empresa, que requiere una dirección de Ethereum y un nombre.
2.  **Crear Producto:** Un formulario para añadir un nuevo producto al catálogo de una empresa existente. Debe solicitar la dirección de la empresa, un ID para el producto, su nombre, precio (en ETH) y una URL de imagen (opcional).
3.  **Listar Productos:** Una sección donde un usuario pueda introducir la dirección de una empresa y ver una lista de todos sus productos, mostrando su nombre, ID y precio.

**5. Requisitos de Implementación y Arquitectura**

*   **Inicialización:** El proyecto debe ser inicializado con `create-next-app` y `git init`.
*   **Estructura de Carpetas:** Organiza el código de forma clara:
    *   `src/app/`: Páginas y layout principal.
    *   `src/components/`: Componentes de React reutilizables para cada funcionalidad.
    *   `src/contracts/`: Debe contener el ABI del contrato en un archivo JSON y una constante con la dirección del mismo.
    *   `src/lib/`: Lógica de servicios, como la conexión a la blockchain.
*   **Manejo de Secretos (MUY IMPORTANTE):**
    *   Toda la información sensible (URL del proveedor, clave privada) debe gestionarse a través de un archivo `.env.local`.
    *   Crea un archivo `.env.example` como plantilla.
    *   La clave privada **NUNCA** debe ser expuesta en el lado del cliente. Para lograr esto, las operaciones de escritura (transacciones que requieren firma) deben ser manejadas exclusivamente a través de **Server Actions** de Next.js. El código del lado del cliente solo debe llamar a estas Server Actions.
*   **Lógica de Interacción con Blockchain:**
    *   Crea un servicio (`src/lib/web3Service.ts`) que configure una instancia de `ethers.Contract` de **solo lectura** (conectada a un `Provider`) para ser usada en el lado del cliente (para listar productos).
    *   Dentro de las **Server Actions** (`src/app/actions.ts`), crea una instancia de contrato de **escritura** (conectada a un `Signer` con la clave privada) para ejecutar las transacciones de forma segura en el servidor.
*   **Lógica para Listar Productos:**
    *   Dado que el contrato no tiene una función para obtener el número total de productos, implementa una solución en el frontend: al buscar productos de una empresa, itera secuencialmente desde el ID 0 hasta un límite razonable (ej. 20) y muestra todos los productos que encuentre, ignorando los "huecos" (IDs que no existen).
*   **Validación de Entradas:** Asegúrate de que las direcciones de Ethereum introducidas en los formularios sean válidas. Utiliza `ethers.isAddress()` y aplica `.trim()` a la entrada del usuario para evitar errores por espacios en blanco.

**6. Entregables del Proyecto**

1.  Una aplicación Next.js funcional que cumpla con todos los requisitos.
2.  Un archivo `README.md` detallado que explique el proyecto, sus funcionalidades y cómo ejecutarlo.
3.  Un archivo `.gitignore` apropiado para un proyecto Next.js.
4.  Código fuente limpio, bien estructurado y con comentarios explicativos en español, especialmente en las partes relacionadas con la interacción Web3.
5.  Un repositorio Git local con al menos un commit inicial que contenga la estructura base del proyecto.

**7. Flujo de Finalización de Tareas**

Al finalizar cualquier conjunto de cambios o nuevas funcionalidades, es mandatorio seguir siempre los siguientes pasos para asegurar que el proyecto quede en un estado consistente y documentado:

1.  **Ajustar `README.md`**: Actualizar la documentación principal con las nuevas características o cambios.
2.  **Ajustar `TODO.md`**: Marcar tareas como completadas o añadir nuevas tareas pendientes.
3.  **Ajustar `project_context.md`**: Regenerar o actualizar el archivo de contexto para que refleje el último estado del código.
4.  **Terminar con un `commit`**: Guardar todos los cambios en el repositorio local de Git con un mensaje descriptivo.