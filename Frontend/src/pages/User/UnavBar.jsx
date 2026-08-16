import { NavLink } from 'react-router-dom';

const UnavBar = () => {
  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-white text-[#b21b46]' : 'text-white/90 hover:bg-white/15 hover:text-white'}`;

  return (
    <nav className="border-b border-white/20 bg-gradient-to-r from-[#b21b46] to-[#f97316] px-6 py-4 text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        <NavLink to="/" className="text-xl font-black tracking-tight">
          🥗 Nutrition Assistant
        </NavLink>
        <div className="flex flex-wrap items-center gap-2">
          <NavLink to="/home" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/dashboard" className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/diet-suggestion" className={linkClass}>
            Diet Suggestion
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default UnavBar;
