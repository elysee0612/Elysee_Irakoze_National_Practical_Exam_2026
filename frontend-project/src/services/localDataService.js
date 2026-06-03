const PRODUCT_STORAGE_KEY = 'sms_products';
const WAREHOUSE_STORAGE_KEY = 'sms_warehouses';
const TRANSACTION_STORAGE_KEY = 'sms_transactions';

const sampleProducts = [
  { productCode: 'P001', productName: 'Fresh Coffee', category: 'Beverages', quantityInStock: 120, unitPrice: 1200, supplierName: 'CafeCo', dateReceived: '2026-05-01' },
  { productCode: 'P002', productName: 'Office Paper', category: 'Stationery', quantityInStock: 280, unitPrice: 450, supplierName: 'PrintLine', dateReceived: '2026-05-03' },
  { productCode: 'P003', productName: 'Cleaning Soap', category: 'Hygiene', quantityInStock: 195, unitPrice: 320, supplierName: 'CleanWell', dateReceived: '2026-05-05' },
  { productCode: 'P004', productName: 'Light Bulb', category: 'Electrical', quantityInStock: 80, unitPrice: 800, supplierName: 'BrightTech', dateReceived: '2026-05-07' },
  { productCode: 'P005', productName: 'Water Bottle', category: 'Beverages', quantityInStock: 340, unitPrice: 250, supplierName: 'HydraPure', dateReceived: '2026-05-09' },
  { productCode: 'P006', productName: 'Printer Ink', category: 'Office Supplies', quantityInStock: 60, unitPrice: 5500, supplierName: 'InkFlow', dateReceived: '2026-05-11' },
  { productCode: 'P007', productName: 'Safety Gloves', category: 'Safety', quantityInStock: 150, unitPrice: 750, supplierName: 'SafeWear', dateReceived: '2026-05-13' },
  { productCode: 'P008', productName: 'A4 Notebooks', category: 'Stationery', quantityInStock: 220, unitPrice: 650, supplierName: 'NoteCraft', dateReceived: '2026-05-15' },
  { productCode: 'P009', productName: 'Hand Sanitizer', category: 'Hygiene', quantityInStock: 200, unitPrice: 480, supplierName: 'PureCare', dateReceived: '2026-05-17' },
  { productCode: 'P010', productName: 'Desk Organizer', category: 'Office Supplies', quantityInStock: 95, unitPrice: 1850, supplierName: 'OrganizeIt', dateReceived: '2026-05-19' }
];

const sampleWarehouses = [
  { warehouseCode: 'W001', warehouseName: 'Kigali Central', warehouseLocation: 'Kigali' },
  { warehouseCode: 'W002', warehouseName: 'Musanze Hub', warehouseLocation: 'Musanze' },
  { warehouseCode: 'W003', warehouseName: 'Huye Depot', warehouseLocation: 'Huye' },
  { warehouseCode: 'W004', warehouseName: 'Rubavu Stock', warehouseLocation: 'Rubavu' },
  { warehouseCode: 'W005', warehouseName: 'Nyagatare Store', warehouseLocation: 'Nyagatare' },
  { warehouseCode: 'W006', warehouseName: 'Ruhango Depot', warehouseLocation: 'Ruhango' },
  { warehouseCode: 'W007', warehouseName: 'Cyangugu Center', warehouseLocation: 'Rusizi' },
  { warehouseCode: 'W008', warehouseName: 'Gisagara Warehouse', warehouseLocation: 'Gisagara' },
  { warehouseCode: 'W009', warehouseName: 'Rwamagana Storage', warehouseLocation: 'Rwamagana' },
  { warehouseCode: 'W010', warehouseName: 'Kirehe Supply', warehouseLocation: 'Kirehe' }
];

const sampleTransactions = [
  { transactionId: 1, transactionDate: '2026-05-01', quantityMoved: 50, transactionType: 'STOCK IN', productCode: 'P001', warehouseCode: 'W001', productName: 'Fresh Coffee', warehouseName: 'Kigali Central' },
  { transactionId: 2, transactionDate: '2026-05-02', quantityMoved: 12, transactionType: 'STOCK OUT', productCode: 'P002', warehouseCode: 'W002', productName: 'Office Paper', warehouseName: 'Musanze Hub' },
  { transactionId: 3, transactionDate: '2026-05-03', quantityMoved: 30, transactionType: 'STOCK IN', productCode: 'P003', warehouseCode: 'W003', productName: 'Cleaning Soap', warehouseName: 'Huye Depot' },
  { transactionId: 4, transactionDate: '2026-05-04', quantityMoved: 18, transactionType: 'STOCK OUT', productCode: 'P004', warehouseCode: 'W004', productName: 'Light Bulb', warehouseName: 'Rubavu Stock' },
  { transactionId: 5, transactionDate: '2026-05-05', quantityMoved: 40, transactionType: 'STOCK IN', productCode: 'P005', warehouseCode: 'W005', productName: 'Water Bottle', warehouseName: 'Nyagatare Store' },
  { transactionId: 6, transactionDate: '2026-05-06', quantityMoved: 20, transactionType: 'STOCK OUT', productCode: 'P006', warehouseCode: 'W006', productName: 'Printer Ink', warehouseName: 'Ruhango Depot' },
  { transactionId: 7, transactionDate: '2026-05-07', quantityMoved: 25, transactionType: 'STOCK IN', productCode: 'P007', warehouseCode: 'W007', productName: 'Safety Gloves', warehouseName: 'Cyangugu Center' },
  { transactionId: 8, transactionDate: '2026-05-08', quantityMoved: 15, transactionType: 'STOCK OUT', productCode: 'P008', warehouseCode: 'W008', productName: 'A4 Notebooks', warehouseName: 'Gisagara Warehouse' },
  { transactionId: 9, transactionDate: '2026-05-09', quantityMoved: 10, transactionType: 'STOCK IN', productCode: 'P009', warehouseCode: 'W009', productName: 'Hand Sanitizer', warehouseName: 'Rwamagana Storage' },
  { transactionId: 10, transactionDate: '2026-05-10', quantityMoved: 8, transactionType: 'STOCK OUT', productCode: 'P010', warehouseCode: 'W010', productName: 'Desk Organizer', warehouseName: 'Kirehe Supply' }
];

const inMemoryStorage = {
  [PRODUCT_STORAGE_KEY]: sampleProducts,
  [WAREHOUSE_STORAGE_KEY]: sampleWarehouses,
  [TRANSACTION_STORAGE_KEY]: sampleTransactions
};

const isLocalStorageAvailable = () => {
  try {
    const testKey = '__sms_test__';
    window.localStorage.setItem(testKey, 'test');
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
};

const getStorage = (key) => {
  if (!isLocalStorageAvailable()) {
    return inMemoryStorage[key];
  }

  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const setStorage = (key, value) => {
  if (!isLocalStorageAvailable()) {
    inMemoryStorage[key] = value;
    return;
  }

  try {
    window.localStorage.setItem(key, value);
  } catch {
    inMemoryStorage[key] = value;
  }
};

const readJson = (key, fallback) => {
  const rawValue = getStorage(key);
  if (!rawValue) return fallback;

  try {
    return JSON.parse(rawValue);
  } catch {
    return fallback;
  }
};

const writeJson = (key, value) => {
  setStorage(key, JSON.stringify(value));
};

export const initializeLocalData = () => {
  if (!readJson(PRODUCT_STORAGE_KEY, null)) {
    writeJson(PRODUCT_STORAGE_KEY, sampleProducts);
  }
  if (!readJson(WAREHOUSE_STORAGE_KEY, null)) {
    writeJson(WAREHOUSE_STORAGE_KEY, sampleWarehouses);
  }
  if (!readJson(TRANSACTION_STORAGE_KEY, null)) {
    writeJson(TRANSACTION_STORAGE_KEY, sampleTransactions);
  }
};

export const getLocalProducts = () => readJson(PRODUCT_STORAGE_KEY, sampleProducts);
export const saveLocalProducts = (products) => writeJson(PRODUCT_STORAGE_KEY, products);
export const getLocalWarehouses = () => readJson(WAREHOUSE_STORAGE_KEY, sampleWarehouses);
export const saveLocalWarehouses = (warehouses) => writeJson(WAREHOUSE_STORAGE_KEY, warehouses);
export const getLocalTransactions = () => readJson(TRANSACTION_STORAGE_KEY, sampleTransactions);
export const saveLocalTransactions = (transactions) => writeJson(TRANSACTION_STORAGE_KEY, transactions);

export const createLocalProduct = (product) => {
  const products = getLocalProducts();
  const nextProduct = { ...product };
  const existing = products.find((item) => item.productCode === nextProduct.productCode);
  if (existing) {
    throw new Error('A product with this code already exists.');
  }
  const updated = [nextProduct, ...products];
  saveLocalProducts(updated);
  return nextProduct;
};

export const createLocalWarehouse = (warehouse) => {
  const warehouses = getLocalWarehouses();
  const nextWarehouse = { ...warehouse };
  const existing = warehouses.find((item) => item.warehouseCode === nextWarehouse.warehouseCode);
  if (existing) {
    throw new Error('A warehouse with this code already exists.');
  }
  const updated = [nextWarehouse, ...warehouses];
  saveLocalWarehouses(updated);
  return nextWarehouse;
};

const resolveProductName = (productCode) => {
  const product = getLocalProducts().find((item) => item.productCode === productCode);
  return product?.productName || '';
};

const resolveWarehouseName = (warehouseCode) => {
  const warehouse = getLocalWarehouses().find((item) => item.warehouseCode === warehouseCode);
  return warehouse?.warehouseName || '';
};

export const createLocalTransaction = (transaction) => {
  const transactions = getLocalTransactions();
  const nextId = transactions.length ? Math.max(...transactions.map((item) => item.transactionId)) + 1 : 1;
  const nextTransaction = {
    transactionId: nextId,
    ...transaction,
    productName: resolveProductName(transaction.productCode),
    warehouseName: resolveWarehouseName(transaction.warehouseCode)
  };
  const updated = [nextTransaction, ...transactions];
  saveLocalTransactions(updated);
  return nextTransaction;
};

export const updateLocalTransaction = (id, transaction) => {
  const transactions = getLocalTransactions();
  const updated = transactions.map((item) =>
    item.transactionId === id
      ? {
          ...item,
          ...transaction,
          productName: resolveProductName(transaction.productCode),
          warehouseName: resolveWarehouseName(transaction.warehouseCode)
        }
      : item
  );
  saveLocalTransactions(updated);
  return updated.find((item) => item.transactionId === id) || null;
};

export const deleteLocalTransaction = (id) => {
  const transactions = getLocalTransactions();
  const updated = transactions.filter((item) => item.transactionId !== id);
  saveLocalTransactions(updated);
  return { success: true };
};

export const getLocalDashboard = () => {
  const products = getLocalProducts();
  const warehouses = getLocalWarehouses();
  const transactions = getLocalTransactions();
  return {
    totalProducts: products.length,
    totalWarehouses: warehouses.length,
    totalTransactions: transactions.length,
    availableStock: products.reduce((sum, product) => sum + Number(product.quantityInStock || 0), 0)
  };
};

export const getLocalReport = (period) => {
  const transactions = getLocalTransactions();
  const report = {
    stockIn: 0,
    stockOut: 0,
    availableStock: getLocalProducts().reduce((sum, product) => sum + Number(product.quantityInStock || 0), 0),
    period: period.toUpperCase()
  };

  report.stockIn = transactions
    .filter((item) => item.transactionType === 'STOCK IN')
    .reduce((sum, item) => sum + Number(item.quantityMoved || 0), 0);
  report.stockOut = transactions
    .filter((item) => item.transactionType === 'STOCK OUT')
    .reduce((sum, item) => sum + Number(item.quantityMoved || 0), 0);

  return report;
};
