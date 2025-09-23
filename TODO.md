# Proyecto dApp E-Commerce: Mejoras Futuras

Todas las tareas de implementación inicial han sido completadas. Este archivo se mantiene para documentar posibles mejoras futuras para el proyecto.

## Sugerencias de Mejora

- **Contrato Inteligente:**
  - **Listado de Productos:** El contrato actual no permite listar todos los productos de una empresa fácilmente. Una mejora sería añadir un contador de productos por empresa y una función que devuelva un array de IDs de productos o los productos mismos.
    ```solidity
    // En la estructura de la empresa o en un mapping aparte
    // mapping(address => uint256) public productCount;

    // Al crear un producto
    // productCount[_direccionEmpresa]++;

    // Nueva función para obtener el total de productos
    // function getProductCount(address _direccionEmpresa) public view returns (uint256) {
    //     return productCount[_direccionEmpresa];
    // }
    ```
  - **Eventos:** Emitir eventos en el contrato para `crearEmpresa` y `crearProducto`. Esto permite que la interfaz de usuario "escuche" estos eventos y se actualice automáticamente sin necesidad de recargar la página.
    ```solidity
    // event EmpresaCreada(address indexed direccionEmpresa, string nombreEmpresa);
    // event ProductoCreado(address indexed direccionEmpresa, uint256 indexed idProducto);
    ```
- **Frontend:**
  - **Gestión de Estado:** Para una aplicación más compleja, considerar el uso de una librería de gestión de estado como Zustand o Redux Toolkit para manejar el estado de la dApp de forma más eficiente.
  - **Notificaciones:** Usar una librería como `react-toastify` para mostrar notificaciones más amigables al usuario sobre el estado de las transacciones (enviada, confirmada, fallida).