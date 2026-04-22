const inv = require('../assets/js/inventory');

test('createProduct', () => {
    const currentTimestamp = new Date().toLocaleString();

    expect(inv.createProduct(currentTimestamp, "URL imagen", 10, 100)).toEqual({name: currentTimestamp, image: "URL imagen", price: 10, stock: 100});
});

test('Inventario inicializado con 4 productos o más', () => {
    expect(inv.inventory.length).toBeGreaterThanOrEqual(4)
});

test('getCurrentDate', () => {
    expect(inv.getCurrentDate()).toBe(new Date().toLocaleString());
});

test('getProductIndex not exists', () => {
    expect(inv.getProductIndex(new Date().toLocaleString())).toBe(-1);
});

test('getProductIndex first', () => {
    expect(inv.getProductIndex(inv.inventory[0].name)).toBe(0);
});

test('getProductIndex last', () => {
    expect(inv.getProductIndex(inv.inventory[inv.inventory.length - 1].name)).toBe(inv.inventory.length - 1);
});

test('removeFromInventory not exists', () => {
    const inventoryLength = inv.inventory.length;
    inv.removeFromInventory(new Date().toLocaleString());

    expect(inv.inventory.length).toBe(inventoryLength);
});

test('removeFromInventory', () => {
    const inventoryLength = inv.inventory.length;
    const productName = inv.inventory[0].name;
    inv.removeFromInventory(productName);

    expect(inv.inventory.length).toBe(inventoryLength - 1);
    expect(inv.getProductIndex(productName)).toBe(-1);
});

test('updateInventory new product', () => {
    const inventoryLength = inv.inventory.length;
    const currentTimestamp = new Date().toLocaleString();
    const product = inv.createProduct(currentTimestamp, "URL imagen", 10, 100)

    inv.updateInventory(product);

    expect(inv.inventory.length).toBe(inventoryLength + 1);
    expect(inv.getProductIndex(product.name)).not.toBe(-1);
});

test('updateInventory update product', () => {
    const inventoryLength = inv.inventory.length;
    const product = inv.inventory[0];

    product.image = "New URL for the image";
    product.price = 20;
    product.stock = 30;

    inv.updateInventory(product);

    expect(inv.inventory.length).toBe(inventoryLength);
    expect(inv.inventory[0]).toEqual(product);
});