/**
 * Actualiza el cuerpo de una tabla con los datos de un inventario.
 * PRECONDICIÓN: el cuerpo de la tabla debe estar etiquetado con el
 *               identificador "inventory".
 *
 * @param {Array} inventory Inventario de productos.
 */
const refreshTable = (inventory) => {
  // Obtener el elemento HTML del cuerpo de la tabla
  const tableBody = document.getElementById("inventory");
  // Eliminar el contenido
  while (tableBody.firstChild) {
    tableBody.removeChild(tableBody.lastChild);
  }
  // Recorrer el inventario y, por cada elemento, insertar los datos
  inventory.forEach(item => {
    const tableRow = document.createElement("tr");
    tableRow.innerHTML = `<td>${item.name}</td>
                          <td><img height="120px" src="${item.image}" alt="${item.name}"></td>
                          <td>${item.price}</td>
                          <td>${item.stock}</td>
                          <td><button type="button" class="outline secondary" onclick="removeFromInventory('${item.name}');refreshTable(inventory);">❌</button>`;
    tableBody.appendChild(tableRow);
  });
};

/**
 * Obtiene un producto con los datos introducidos en el formulario.
 * PRECONDICIÓN: debe existir un formulario con el nombre "product".
 *
 * @returns {Object} Referencia al producto
 */
const getProduct = () => {
  // Obtiene el formulario con los datos del producto
  const product = new FormData(document.forms.product);
  // Devuelve un objeto con los valores introducidos
  return Object.fromEntries(product);
}