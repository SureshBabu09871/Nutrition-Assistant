import { useNavigate } from 'react-router-dom';
import Unavbar from './User/UnavBar';

const Home = () => {
  const navigate = useNavigate();

  const highlights = [
    { title: 'Personalized guidance', text: 'Meals tailored to your body, habits, and goals.' },
    { title: 'Simple planning', text: 'Quick advice that fits your routine without overwhelm.' },
    { title: 'Healthy habits', text: 'Balanced choices to support energy, confidence, and wellness.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-amber-100 text-slate-800 flex flex-col">
      <Unavbar />

      <main className="flex-1 px-6 py-10 lg:px-8">
        <section className="mx-auto grid max-w-7xl gap-8 rounded-[32px] border border-white/70 bg-white/70 p-8 shadow-[0_20px_80px_rgba(180,27,70,0.12)] backdrop-blur md:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
          <div className="flex flex-col justify-center">
            <span className="mb-4 w-fit rounded-full bg-rose-100 px-3 py-1 text-sm font-semibold text-rose-700">
              ✨ Nutrition made simple
            </span>
            <h1 className="text-4xl font-black leading-tight text-slate-900 sm:text-5xl">
              Build a stronger routine with smart, nourishing choices.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Discover a healthier path with a diet plan that fits your lifestyle, your goals, and your day-to-day energy.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/diet-suggestion')}
                className="rounded-full bg-[#b21b46] px-6 py-3 font-semibold text-white shadow-lg shadow-rose-200 transition hover:-translate-y-0.5 hover:bg-[#a1183f]"
              >
                Get my diet plan
              </button>
              <button
                onClick={() => navigate('/home')}
                className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:border-rose-300 hover:text-rose-700"
              >
                Explore wellness tips
              </button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.title} className="rounded-2xl border border-rose-100 bg-rose-50/70 p-4">
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[28px] bg-slate-900 p-3 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80"
              alt="Healthy meal prep"
              className="h-full min-h-[320px] w-full rounded-[22px] object-cover"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-white/90 p-4 shadow-lg backdrop-blur">
              <p className="text-sm font-semibold text-rose-700">Today’s focus</p>
              <p className="mt-1 text-lg font-bold text-slate-900">Balanced meals, better energy, and sustainable habits.</p>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-10 grid max-w-7xl gap-6 lg:grid-cols-3">
          <div className="rounded-[24px] border border-white/70 bg-white/80 p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-600">Nutrition insights</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">Stay on track with easy guidance</h2>
            <p className="mt-3 text-slate-600">Receive practical suggestions that encourage consistency without sacrificing enjoyment.</p>
          </div>
          <div className="rounded-[24px] border border-white/70 bg-white/80 p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-600">Daily support</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">Flexible plans for real life</h2>
            <p className="mt-3 text-slate-600">Choose a plan that fits your preferences, whether you want to maintain, lose, or gain weight.</p>
          </div>
          <div className="rounded-[24px] border border-white/70 bg-white/80 p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-rose-600">Feel stronger</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">Make every meal count</h2>
            <p className="mt-3 text-slate-600">Focus on balance, nourishment, and habits that help you feel your best every day.</p>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 px-6 py-8 text-center text-sm text-slate-300">
        <p>© 2026 Nutrition Assistant. Helping you create healthier routines with confidence.</p>
      </footer>
    </div>
  );
};

export default Home;
