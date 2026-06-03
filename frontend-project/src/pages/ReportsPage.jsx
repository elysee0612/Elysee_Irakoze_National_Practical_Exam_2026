import { useEffect, useState } from 'react';
import { getReport } from '../services/apiService';
import StatsCard from '../components/StatsCard';

const ReportsPage = () => {
  const [period, setPeriod] = useState('daily');
  const [report, setReport] = useState({ stockIn: 0, stockOut: 0, availableStock: 0, period: 'DAILY' });
  const [error, setError] = useState('');

  const loadReport = async () => {
    try {
      const data = await getReport(period);
      setReport(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to load report information.');
    }
  };

  useEffect(() => {
    loadReport();
  }, [period]);

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.24em] text-cyan-600">Stock Reports</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Daily, weekly, and monthly summaries</h1>
        <p className="mt-2 text-slate-500">Filter stock movement to review available stock, stock in, and stock out quantities.</p>
      </div>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
          <p className="text-sm font-medium text-slate-700">Report period</p>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="mt-3 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
      </div>

      {error && <p className="mb-4 rounded-3xl bg-red-100 p-4 text-sm text-red-700">{error}</p>}

      <div className="grid gap-6 lg:grid-cols-3">
        <StatsCard title="Available Stock" value={report.availableStock} description="Current quantity in stock" />
        <StatsCard title="Stock In" value={report.stockIn} description="Incoming stock this period" />
        <StatsCard title="Stock Out" value={report.stockOut} description="Outgoing stock this period" />
      </div>

      <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
        <h2 className="text-xl font-semibold text-slate-900">Report overview</h2>
        <p className="mt-2 text-slate-500">Summary for the selected period: {report.period}.</p>
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th className="px-4 py-3">Metric</th>
                <th className="px-4 py-3">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900">Available Stock</td>
                <td className="px-4 py-3">{report.availableStock}</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900">Stock In</td>
                <td className="px-4 py-3">{report.stockIn}</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900">Stock Out</td>
                <td className="px-4 py-3">{report.stockOut}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default ReportsPage;
