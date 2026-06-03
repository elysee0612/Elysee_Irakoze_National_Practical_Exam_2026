import { useEffect, useState } from 'react';
import StatsCard from '../components/StatsCard';
import { getDashboard } from '../services/apiService';

const DashboardPage = () => {
  const [data, setData] = useState({
    totalProducts: 0,
    totalWarehouses: 0,
    totalTransactions: 0,
    availableStock: 0
  });
  const [error, setError] = useState('');

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const result = await getDashboard();
        setData(result);
      } catch (err) {
        setError(err.response?.data?.error || 'Unable to load dashboard data.');
      }
    };

    loadDashboard();
  }, []);

  return (
    <section>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-600">Inventory Dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Welcome back, Inventory Manager</h1>
          <p className="mt-2 text-slate-500">Monitor stock levels, track warehouses, and review transaction activity.</p>
        </div>
      </div>

      {error && <p className="mb-4 rounded-3xl bg-red-100 p-4 text-sm text-red-700">{error}</p>}

      <div className="grid gap-6 lg:grid-cols-4">
        <StatsCard title="Total Products" value={data.totalProducts} description="Product catalog count" color="" />
        <StatsCard title="Total Warehouses" value={data.totalWarehouses} description="Warehouse locations" color="" />
        <StatsCard title="Total Transactions" value={data.totalTransactions} description="All stock movement records" color="" />
        <StatsCard title="Available Stock" value={data.availableStock} description="Current available quantity" color="" />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Quick actions</h2>
          <p className="mt-3 text-slate-500">Use the menu to add products, register warehouses, manage stock transactions, and view stock reports.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Database status</h2>
          <p className="mt-3 text-slate-500">This application connects to the SMS MySQL database running on XAMPP. Ensure the server is active and the proper database exists.</p>
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
