import { useEffect, useState } from 'react';
import { createWarehouse, getWarehouses } from '../services/apiService';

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

const WarehousePage = () => {
  const [warehouse, setWarehouse] = useState({
    warehouseCode: '',
    warehouseName: '',
    warehouseLocation: ''
  });
  const [warehouses, setWarehouses] = useState(sampleWarehouses);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadWarehouses = async () => {
    try {
      const data = await getWarehouses();
      if (data?.length) {
        setWarehouses(data);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to load warehouses.');
    }
  };

  useEffect(() => {
    loadWarehouses();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setWarehouse((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');

    try {
      await createWarehouse(warehouse);
      setMessage('Warehouse inserted successfully.');
      setWarehouse({ warehouseCode: '', warehouseName: '', warehouseLocation: '' });
      loadWarehouses();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to insert warehouse.');
    }
  };

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.24em] text-cyan-600">Warehouse Management</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Register warehouse location</h1>
        <p className="mt-2 text-slate-500">Add new storage sites to the stock management system.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium text-slate-700">Warehouse Code</label>
              <input
                name="warehouseCode"
                value={warehouse.warehouseCode}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Warehouse Name</label>
              <input
                name="warehouseName"
                value={warehouse.warehouseName}
                onChange={handleChange}
                className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Warehouse Location</label>
              <input
                name="warehouseLocation"
                value={warehouse.warehouseLocation}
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
              Insert Warehouse
            </button>
          </form>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Registered warehouses</h2>
          <p className="mt-2 text-sm text-slate-500">Review the active warehouse locations in the system.</p>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3">Code</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Location</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {warehouses.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="px-4 py-5 text-slate-500">No warehouses available yet.</td>
                  </tr>
                ) : (
                  warehouses.map((item) => (
                    <tr key={item.warehouseCode} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium text-slate-900">{item.warehouseCode}</td>
                      <td className="px-4 py-3">{item.warehouseName}</td>
                      <td className="px-4 py-3">{item.warehouseLocation}</td>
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

export default WarehousePage;
