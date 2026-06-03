import { useEffect, useState } from 'react';
import {
  createTransaction,
  getProducts,
  getWarehouses,
  getTransactions,
  updateTransaction,
  deleteTransaction
} from '../services/apiService';

const sampleProducts = [
  { productCode: 'P001', productName: 'Fresh Coffee' },
  { productCode: 'P002', productName: 'Office Paper' },
  { productCode: 'P003', productName: 'Cleaning Soap' },
  { productCode: 'P004', productName: 'Light Bulb' },
  { productCode: 'P005', productName: 'Water Bottle' },
  { productCode: 'P006', productName: 'Printer Ink' },
  { productCode: 'P007', productName: 'Safety Gloves' },
  { productCode: 'P008', productName: 'A4 Notebooks' },
  { productCode: 'P009', productName: 'Hand Sanitizer' },
  { productCode: 'P010', productName: 'Desk Organizer' }
];

const sampleWarehouses = [
  { warehouseCode: 'W001', warehouseName: 'Kigali Central' },
  { warehouseCode: 'W002', warehouseName: 'Musanze Hub' },
  { warehouseCode: 'W003', warehouseName: 'Huye Depot' },
  { warehouseCode: 'W004', warehouseName: 'Rubavu Stock' },
  { warehouseCode: 'W005', warehouseName: 'Nyagatare Store' },
  { warehouseCode: 'W006', warehouseName: 'Ruhango Depot' },
  { warehouseCode: 'W007', warehouseName: 'Cyangugu Center' },
  { warehouseCode: 'W008', warehouseName: 'Gisagara Warehouse' },
  { warehouseCode: 'W009', warehouseName: 'Rwamagana Storage' },
  { warehouseCode: 'W010', warehouseName: 'Kirehe Supply' }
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

const TransactionsPage = () => {
  const [transaction, setTransaction] = useState({
    transactionDate: '',
    quantityMoved: '',
    transactionType: 'STOCK IN',
    productCode: '',
    warehouseCode: ''
  });
  const [transactions, setTransactions] = useState(sampleTransactions);
  const [products, setProducts] = useState(sampleProducts);
  const [warehouses, setWarehouses] = useState(sampleWarehouses);
  const [selectedId, setSelectedId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadLists = async () => {
    try {
      const [productsData, warehousesData, transactionsData] = await Promise.all([
        getProducts(),
        getWarehouses(),
        getTransactions()
      ]);
      if (productsData?.length) setProducts(productsData);
      if (warehousesData?.length) setWarehouses(warehousesData);
      if (transactionsData?.length) setTransactions(transactionsData);
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to load transaction data.');
    }
  };

  useEffect(() => {
    loadLists();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setTransaction((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setSelectedId(null);
    setTransaction({
      transactionDate: '',
      quantityMoved: '',
      transactionType: 'STOCK IN',
      productCode: '',
      warehouseCode: ''
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');

    try {
      const payload = {
        ...transaction,
        quantityMoved: Number(transaction.quantityMoved)
      };

      if (selectedId) {
        await updateTransaction(selectedId, payload);
        setMessage('Transaction updated successfully.');
      } else {
        await createTransaction(payload);
        setMessage('Transaction created successfully.');
      }

      resetForm();
      loadLists();
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to save transaction.');
    }
  };

  const handleEdit = (item) => {
    setSelectedId(item.transactionId);
    setTransaction({
      transactionDate: item.transactionDate.slice(0, 10),
      quantityMoved: item.quantityMoved,
      transactionType: item.transactionType,
      productCode: item.productCode,
      warehouseCode: item.warehouseCode
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    setMessage('');
    setError('');

    if (!window.confirm('Delete this transaction?')) {
      return;
    }

    try {
      await deleteTransaction(id);
      setMessage('Transaction deleted successfully.');
      if (selectedId === id) {
        resetForm();
      }
      loadLists();
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to delete transaction.');
    }
  };

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.24em] text-cyan-600">Transaction Tracking</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Stock transactions</h1>
        <p className="mt-2 text-slate-500">Insert, update, and remove transaction records for stock movement.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium text-slate-700">Transaction Date</label>
              <input
                name="transactionDate"
                type="date"
                value={transaction.transactionDate}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">Quantity Moved</label>
              <input
                name="quantityMoved"
                type="number"
                min="1"
                value={transaction.quantityMoved}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">Transaction Type</label>
              <select
                name="transactionType"
                value={transaction.transactionType}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
              >
                <option value="STOCK IN">STOCK IN</option>
                <option value="STOCK OUT">STOCK OUT</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">Product</label>
              <select
                name="productCode"
                value={transaction.productCode}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                required
              >
                <option value="">Select a product</option>
                {products.map((item) => (
                  <option key={item.productCode} value={item.productCode}>
                    {item.productName} ({item.productCode})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">Warehouse</label>
              <select
                name="warehouseCode"
                value={transaction.warehouseCode}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                required
              >
                <option value="">Select a warehouse</option>
                {warehouses.map((item) => (
                  <option key={item.warehouseCode} value={item.warehouseCode}>
                    {item.warehouseName} ({item.warehouseCode})
                  </option>
                ))}
              </select>
            </div>

            {message && <p className="rounded-3xl bg-emerald-100 p-4 text-sm text-emerald-700">{message}</p>}
            {error && <p className="rounded-3xl bg-red-100 p-4 text-sm text-red-700">{error}</p>}

            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="submit" className="rounded-3xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700">
                {selectedId ? 'Update Transaction' : 'Insert Transaction'}
              </button>
              <button type="button" onClick={resetForm} className="rounded-3xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                Clear
              </button>
            </div>
          </form>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Transactions history</h2>
          <p className="mt-2 text-sm text-slate-500">Manage existing stock movement records with update and delete actions.</p>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Warehouse</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-4 py-5 text-slate-500">No transactions recorded yet.</td>
                  </tr>
                ) : (
                  transactions.map((item) => (
                    <tr key={item.transactionId} className="hover:bg-slate-50">
                      <td className="px-4 py-3">{item.transactionDate.slice(0, 10)}</td>
                      <td className="px-4 py-3">{item.productName}</td>
                      <td className="px-4 py-3">{item.warehouseName}</td>
                      <td className="px-4 py-3">{item.transactionType}</td>
                      <td className="px-4 py-3">{item.quantityMoved}</td>
                      <td className="px-4 py-3 space-x-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="rounded-2xl bg-cyan-600 px-3 py-2 text-xs font-semibold text-white hover:bg-cyan-700"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item.transactionId)}
                          className="rounded-2xl bg-rose-500 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-600"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransactionsPage;
