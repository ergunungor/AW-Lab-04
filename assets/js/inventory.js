/**
 * Crea un nuevo producto.
 *
 * @returns {object} Referencia al producto.
 */

const createProduct = (name, image, price, stock) => {
  return {
    name: name,
    image: image,
    price: price,
    stock: stock
  };
};
if (typeof module !== "undefined") module.exports.createProduct = createProduct;

/**
 * Inventario de la tienda.
 */
let inventory = [
  createProduct("Real Madrid Jersey", "https://shop.realmadrid.com/cdn/shop/files/image_5_6c1e66e4-f72a-49a8-819c-1c13ef555e1b.webp?v=1767820849", 119.99, 10),
  createProduct("Adidas Match Ball", "https://resize.sprintercdn.com/b/1024x1536/products/0404575/balon-mundial-trionda-2026-competition_0404575_00_5_3620533024.jpg?w=1024&q=75", 39.99, 5),
  createProduct("Adidas Predator Gloves", "https://www.futbolemotion.com/imagesarticulos/274075/grandes/guantes-adidas-predator-pro-hybrid-multicolor-0.webp", 59.99, 3),
  createProduct("Adidas Predator Boot", "https://images.prodirectsport.com/ProductImages/Main/1047116_Main_2070846.jpg", 59.99, 3),
];
if (typeof module !== "undefined") module.exports.inventory = inventory;

/**
 * Obtiene la hora y fecha actuales y lo imprime según el formato del
 * locale correspondiente.
 *
 * @returns {string} La fecha y hora actuales según el formato indicado.
 */
const getCurrentDate = () => {
  return new Date().toLocaleString();
};
/**
 * Escribe por consola un mensaje pero añadiendole antes la hora y fecha
 * actuales siguiendo el formato: ||fecha actual|| mensaje
 *
 * @param {string} msg El mensaje a mostrar por consola
 */
const log = (msg) => {
  const now = getCurrentDate();
  console.log(`||${now}|| ${msg}`);
};

/**
 * Obtiene el índice de un producto del inventario a partir de su nombre.
 *
 * @param {string} name Nombre del producto.
 * @returns {number} Índice del producto dentro del inventario si existe
 *                   ó -1 en caso contrario.
 */
const getProductIndex = (name) => {
  return inventory.findIndex(product => product.name === name);
};
if (typeof module !== "undefined")
  module.exports.getProductIndex = getProductIndex;

/**
 * Elimina un producto del inventario.
 *
 * @param {string} name Nombre del producto.
 */
const removeFromInventory = (name) => {
  const index = getProductIndex(name);
  if (index !== -1) {
    inventory.splice(index, 1);
    log(`${name} has been removed from inventory.`);
  } else {
    log(`${name} is not found in the inventory.`);
  }
};
if (typeof module !== "undefined")
  module.exports.removeFromInventory = removeFromInventory;

/**
 * Actualiza el inventario con un producto dado. Para ello, o bien agrega
 * el producto si no existe en el inventario, o bien modifica sus datos
 * en caso de que si exista.
 *
 * @param {object} product Referencia al producto.
 */
const updateInventory = (product) => {
  const index = getProductIndex(product.name);
  if (index !== -1) {
    inventory[index] = product;
    log(`${product.name} has been updated in the inventory.`);
  } else {
    inventory.push(product);
    log(`${product.name} has been added to the inventory.`);
  }
};
if (typeof module !== "undefined")
  module.exports.updateInventory = updateInventory;

/**
 * Exporta, al almacén local y en formato JSON, el estado actual del
 * inventario.
 *
 * @param {name} Nombre del inventario exportado.
 */
const serializeInventory = (name) => {
  const data = JSON.stringify(inventory);
  if (typeof localStorage !== "undefined") localStorage.setItem(name, data);
  if (typeof alert !== "undefined") alert(`${name} exported successfully.`);
};

/**
 * Importa el inventario desde el almacén local. Una vez importado,
 * lo elimina del mismo.
 *
 * @param {name} Nombre del inventario importado.
 */
const deserializeInventory = (name) => {
  const data = localStorage.getItem(name);
  if (data) {
    inventory = JSON.parse(data);
    localStorage.removeItem(name);
    alert(`${name} imported successfully.`);
  } else {
    alert(`${name} is not found in the local storage.`);
  }
};

if (typeof module !== "undefined") {
  module.exports = {
    createProduct,
    inventory,
    getCurrentDate,
    getProductIndex,
    removeFromInventory,
    updateInventory
  };
}