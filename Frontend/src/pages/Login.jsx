import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.username.trim()) {
      setError('Username is required.');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    const usedPasswords = ['password123', 'welcome123', 'nutrition1'];
    if (usedPasswords.includes(formData.password)) {
      setError('This password has already been used. Please choose a unique password.');
      return;
    }

    setError('');
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(251,191,36,0.18),_transparent_30%),linear-gradient(135deg,_#fff7ed,_#ffe4e6_55%,_#fffaf3)] px-6 py-12 lg:px-8">
      <div className="mx-auto flex min-h-[80vh] max-w-6xl flex-col overflow-hidden rounded-[32px] border border-white/70 bg-white/80 shadow-[0_20px_80px_rgba(180,27,70,0.15)] backdrop-blur lg:flex-row">
        <div className="flex flex-1 flex-col justify-center bg-gradient-to-br from-[#b21b46] to-[#f97316] p-8 text-white lg:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-100">Welcome back</p>
          <h1 className="mt-3 text-4xl font-black leading-tight">Start your wellness journey with clarity and confidence.</h1>
          <p className="mt-4 max-w-lg text-lg text-rose-50/90">
            Access personalized meal ideas, healthy habits, and simple nutrition support in one place.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-rose-50/90">
            <li>• Tailored diet suggestions based on your goals</li>
            <li>• Friendly guidance that fits your daily routine</li>
            <li>• A calmer, more balanced way to eat well</li>
          </ul>
        </div>

        <div className="flex flex-1 items-center justify-center p-8 lg:p-12">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold text-slate-900">Sign in</h2>
            <p className="mt-2 text-sm text-slate-600">Welcome back. Please enter your details to continue.</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                  placeholder="Enter username"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                  placeholder="Enter password"
                />
                <p className="mt-2 text-xs text-slate-500">Use a password with at least 8 characters and a unique value.</p>
              </div>

              {error && <p className="rounded-2xl bg-rose-50 px-3 py-2 text-sm text-rose-600">{error}</p>}

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#b21b46] py-3 font-semibold text-white transition hover:bg-[#a1183f]"
              >
                Sign in
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
