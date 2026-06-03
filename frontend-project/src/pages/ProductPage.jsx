import { useEffect, useState } from 'react';
import { createProduct, getProducts } from '../services/apiService';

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

const ProductPage = () => {
  const [product, setProduct] = useState({
    productCode: '',
    productName: '',
    category: '',
    quantityInStock: '',
    unitPrice: '',
    supplierName: '',
    dateReceived: ''
  });
  const [products, setProducts] = useState(sampleProducts);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadProducts = async () => {
    try {
      const data = await getProducts();
      if (data?.length) {
        setProducts(data);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to load products.');
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');

    try {
      await createProduct({
        ...product,
        quantityInStock: Number(product.quantityInStock),
        unitPrice: Number(product.unitPrice)
      });
      setMessage('Product inserted successfully.');
      setProduct({
        productCode: '',
        productName: '',
        category: '',
        quantityInStock: '',
        unitPrice: '',
        supplierName: '',
        dateReceived: ''
      });
      loadProducts();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to insert product.');
    }
  };

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.24em] text-cyan-600">Product Management</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Register new product</h1>
        <p className="mt-2 text-slate-500">Add stock items and maintain the product catalog.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium text-slate-700">Product Code</label>
              <input
                name="productCode"
                value={product.productCode}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Product Name</label>
              <input
                name="productName"
                value={product.productName}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Category</label>
              <input
                name="category"
                value={product.category}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                required
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-slate-700">Quantity In Stock</label>
                <input
                  name="quantityInStock"
                  type="number"
                  min="0"
                  value={product.quantityInStock}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Unit Price</label>
                <input
                  name="unitPrice"
                  type="number"
                  min="0"
                  step="0.01"
                  value={product.unitPrice}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Supplier Name</label>
              <input
                name="supplierName"
                value={product.supplierName}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Date Received</label>
              <input
                name="dateReceived"
                type="date"
                value={product.dateReceived}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                required
              />
            </div>

            {message && <p className="rounded-3xl bg-emerald-100 p-4 text-sm text-emerald-700">{message}</p>}
            {error && <p className="rounded-3xl bg-red-100 p-4 text-sm text-red-700">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-3xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
            >
              Insert Product
            </button>
          </form>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Active product list</h2>
          <p className="mt-2 text-sm text-slate-500">Review recently added inventory items in the SMS catalog.</p>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-4 py-5 text-slate-500">No products available yet.</td>
                  </tr>
                ) : (
                  products.map((item) => (
                    <tr key={item.productCode} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium text-slate-900">{item.productCode}</td>
                      <td className="px-4 py-3">{item.productName}</td>
                      <td className="px-4 py-3">{item.category}</td>
                      <td className="px-4 py-3">{item.quantityInStock}</td>
                      <td className="px-4 py-3">RWF {item.unitPrice}</td>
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

export default ProductPage;
