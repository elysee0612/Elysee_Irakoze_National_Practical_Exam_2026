const StatsCard = ({ title, value, description, color }) => {
  return (
    <div className={`rounded-3xl border border-slate-200/80 bg-white p-6 shadow-soft ${color}`}>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">{title}</p>
      <p className="mt-4 text-3xl font-semibold text-slate-900">{value}</p>
      {description && <p className="mt-2 text-sm text-slate-500">{description}</p>}
    </div>
  );
};

export default StatsCard;
