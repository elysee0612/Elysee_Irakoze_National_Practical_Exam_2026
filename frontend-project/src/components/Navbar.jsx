import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/products', label: 'Product' },
  { path: '/warehouses', label: 'Warehouse' },
  { path: '/transactions', label: 'Transactions' },
  { path: '/reports', label: 'Reports' },
  { path: '/logout', label: 'Logout' }
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-slate-900 text-white shadow-soft sticky top-0 z-30">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 text-lg font-semibold">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500 text-2xl">R</div>
          <div>
            <div>Rwanda SMS</div>
            <div className="text-sm text-cyan-200">National Practical Exam 2026</div>
          </div>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-white sm:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span className="text-xl">☰</span>
        </button>

        <div className={`${open ? 'block' : 'hidden'} w-full sm:block sm:w-auto`}>
          <div className="mt-4 flex flex-col gap-2 rounded-3xl border border-slate-800 bg-slate-800/95 p-4 shadow-soft sm:mt-0 sm:flex-row sm:items-center sm:p-2">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-2 text-sm font-medium transition ${
                    isActive ? 'bg-cyan-500 text-slate-950' : 'text-slate-200 hover:bg-slate-700/80 hover:text-white'
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
