import { useMemo, useState } from 'react';
import Unavbar from './User/UnavBar';

const foodLibrary = [
  { name: 'Greek Yogurt', calories: 150, protein: 20, carbs: 10, fat: 5 },
  { name: 'Salmon Bowl', calories: 420, protein: 32, carbs: 35, fat: 18 },
  { name: 'Avocado Toast', calories: 310, protein: 9, carbs: 34, fat: 15 },
  { name: 'Chicken Salad', calories: 360, protein: 28, carbs: 20, fat: 14 },
  { name: 'Smoothie', calories: 240, protein: 12, carbs: 35, fat: 7 },
];

const Dashboard = () => {
  const [profile, setProfile] = useState({
    name: 'Mina',
    age: 28,
    height: 168,
    weight: 62,
    goal: 'Maintain',
    activity: 'Moderate',
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [bmiData, setBmiData] = useState({ height: 168, weight: 62 });
  const [calorieData, setCalorieData] = useState({
    age: 28,
    height: 168,
    weight: 62,
    gender: 'female',
    activity: 'moderate',
  });

  const searchResults = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return foodLibrary.slice(0, 3);
    return foodLibrary.filter((item) => item.name.toLowerCase().includes(query));
  }, [searchTerm]);

  const bmiValue = useMemo(() => {
    const heightInMeters = bmiData.height / 100;
    return heightInMeters > 0 ? (bmiData.weight / (heightInMeters * heightInMeters)).toFixed(1) : '0.0';
  }, [bmiData]);

  const bmiLabel = useMemo(() => {
    const value = Number(bmiValue);
    if (value < 18.5) return 'Underweight';
    if (value < 25) return 'Healthy';
    if (value < 30) return 'Overweight';
    return 'Obese';
  }, [bmiValue]);

  const calorieEstimate = useMemo(() => {
    const base = calorieData.gender === 'female'
      ? 10 * calorieData.weight + 6.25 * calorieData.height - 5 * calorieData.age - 161
      : 10 * calorieData.weight + 6.25 * calorieData.height - 5 * calorieData.age + 5;

    const multiplier = calorieData.activity === 'low'
      ? 1.2
      : calorieData.activity === 'moderate'
        ? 1.55
        : 1.9;

    return Math.round(base * multiplier);
  }, [calorieData]);

  const recommendations = useMemo(() => {
    if (profile.goal === 'Lose') {
      return [
        'Increase vegetables at lunch and dinner.',
        'Choose protein-rich breakfasts to stay fuller longer.',
        'Swap sugary drinks for water or green tea.',
      ];
    }
    if (profile.goal === 'Gain') {
      return [
        'Add healthy snacks with nuts, yogurt, or fruit.',
        'Pair meals with complex carbs and protein.',
        'Keep hydration steady to support recovery.',
      ];
    }
    return [
      'Keep meals balanced with protein, fiber, and healthy fats.',
      'Aim for regular meals and short walks after dinner.',
      'Use the planner to keep consistency simple.',
    ];
  }, [profile.goal]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-amber-100 text-slate-800">
      <Unavbar />

      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 lg:px-8">
        <section className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-[0_20px_80px_rgba(180,27,70,0.12)] backdrop-blur">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-600">User dashboard</p>
              <h1 className="mt-2 text-3xl font-black text-slate-900">Hello, {profile.name}</h1>
              <p className="mt-3 max-w-2xl text-slate-600">
                Your nutrition workspace is ready with authentication, planning, food search, calculators, and daily tracking in one place.
              </p>
            </div>
            <div className="rounded-2xl bg-gradient-to-r from-[#b21b46] to-[#f97316] px-5 py-4 text-white shadow-lg">
              <p className="text-sm font-semibold text-rose-100">Authenticated</p>
              <p className="mt-1 text-xl font-bold">Secure nutrition profile active</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] border border-rose-100 bg-rose-50 p-4">
              <p className="text-sm font-semibold text-rose-700">Daily calories</p>
              <p className="mt-2 text-3xl font-black text-slate-900">{calorieEstimate}</p>
              <p className="mt-1 text-sm text-slate-600">Estimated goal for today</p>
            </div>
            <div className="rounded-[24px] border border-emerald-100 bg-emerald-50 p-4">
              <p className="text-sm font-semibold text-emerald-700">Protein target</p>
              <p className="mt-2 text-3xl font-black text-slate-900">95g</p>
              <p className="mt-1 text-sm text-slate-600">Supports muscle and recovery</p>
            </div>
            <div className="rounded-[24px] border border-amber-100 bg-amber-50 p-4">
              <p className="text-sm font-semibold text-amber-700">Hydration</p>
              <p className="mt-2 text-3xl font-black text-slate-900">2.1L</p>
              <p className="mt-1 text-sm text-slate-600">Keep your energy steady</p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[28px] border border-white/70 bg-white/80 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-600">Meal planner</p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">Plan your day</h2>
              </div>
              <span className="rounded-full bg-rose-100 px-3 py-1 text-sm font-semibold text-rose-700">Balanced</span>
            </div>

            <div className="mt-5 space-y-3">
              {['Breakfast', 'Lunch', 'Dinner'].map((meal, index) => (
                <div key={meal} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div>
                    <p className="font-semibold text-slate-900">{meal}</p>
                    <p className="text-sm text-slate-600">{index === 0 ? 'Yogurt bowl' : index === 1 ? 'Chicken salad' : 'Salmon bowl'}</p>
                  </div>
                  <button className="rounded-full bg-[#b21b46] px-3 py-1.5 text-sm font-semibold text-white">
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-white/70 bg-white/80 p-6 shadow-sm">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">Food search</p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">Find foods quickly</h2>
            </div>

            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="mt-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
              placeholder="Search meals or foods"
            />

            <div className="mt-4 space-y-2">
              {searchResults.map((item) => (
                <div key={item.name} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-slate-900">{item.name}</p>
                      <p className="text-sm text-slate-600">{item.calories} kcal • {item.protein}g protein</p>
                    </div>
                    <button className="rounded-full border border-rose-200 px-3 py-1 text-sm font-semibold text-rose-700">
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[28px] border border-white/70 bg-white/80 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">BMI calculator</p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">Body metrics</h2>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">{bmiLabel}</span>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <label className="text-sm font-semibold text-slate-700">
                Height (cm)
                <input
                  type="number"
                  value={bmiData.height}
                  onChange={(event) => setBmiData((prev) => ({ ...prev, height: Number(event.target.value) }))}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                Weight (kg)
                <input
                  type="number"
                  value={bmiData.weight}
                  onChange={(event) => setBmiData((prev) => ({ ...prev, weight: Number(event.target.value) }))}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none"
                />
              </label>
            </div>

            <div className="mt-5 rounded-[24px] bg-slate-900 p-5 text-white">
              <p className="text-sm text-slate-300">Your BMI</p>
              <p className="mt-1 text-4xl font-black">{bmiValue}</p>
              <p className="mt-2 text-sm text-slate-300">A healthy range is typically between 18.5 and 24.9.</p>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/70 bg-white/80 p-6 shadow-sm">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600">Calorie calculator</p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">Estimate needs</h2>
            </div>

            <div className="mt-5 space-y-4">
              <label className="block text-sm font-semibold text-slate-700">
                Age
                <input
                  type="number"
                  value={calorieData.age}
                  onChange={(event) => setCalorieData((prev) => ({ ...prev, age: Number(event.target.value) }))}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none"
                />
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm font-semibold text-slate-700">
                  Height (cm)
                  <input
                    type="number"
                    value={calorieData.height}
                    onChange={(event) => setCalorieData((prev) => ({ ...prev, height: Number(event.target.value) }))}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none"
                  />
                </label>
                <label className="text-sm font-semibold text-slate-700">
                  Weight (kg)
                  <input
                    type="number"
                    value={calorieData.weight}
                    onChange={(event) => setCalorieData((prev) => ({ ...prev, weight: Number(event.target.value) }))}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none"
                  />
                </label>
              </div>
              <label className="block text-sm font-semibold text-slate-700">
                Activity
                <select
                  value={calorieData.activity}
                  onChange={(event) => setCalorieData((prev) => ({ ...prev, activity: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none"
                >
                  <option value="low">Low</option>
                  <option value="moderate">Moderate</option>
                  <option value="high">High</option>
                </select>
              </label>
            </div>

            <div className="mt-5 rounded-[24px] bg-gradient-to-r from-[#b21b46] to-[#f97316] p-5 text-white">
              <p className="text-sm text-rose-100">Estimated calorie needs</p>
              <p className="mt-1 text-4xl font-black">{calorieEstimate} kcal</p>
              <p className="mt-2 text-sm text-rose-50">This estimate can guide meal planning and daily nutrition tracking.</p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[28px] border border-white/70 bg-white/80 p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-600">Nutrition recommendations</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Tailored for your goal</h2>
            <ul className="mt-5 space-y-3">
              {recommendations.map((tip) => (
                <li key={tip} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[28px] border border-white/70 bg-white/80 p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-600">Daily nutrition tracking</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Progress snapshot</h2>

            <div className="mt-5 space-y-4">
              {[
                ['Calories', 74, 'bg-rose-500'],
                ['Protein', 82, 'bg-emerald-500'],
                ['Carbs', 68, 'bg-amber-500'],
                ['Fats', 61, 'bg-sky-500'],
              ].map(([label, value, color]) => (
                <div key={label}>
                  <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-700">
                    <span>{label}</span>
                    <span>{value}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-200">
                    <div className={`h-3 rounded-full ${color}`} style={{ width: `${value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[28px] border border-white/70 bg-white/80 p-6 shadow-sm">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Profile management</p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">Keep your details up to date</h2>
            </div>
            <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">
              Goal: {profile.goal}
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">
              Full name
              <input
                value={profile.name}
                onChange={(event) => setProfile((prev) => ({ ...prev, name: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none"
              />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Goal
              <select
                value={profile.goal}
                onChange={(event) => setProfile((prev) => ({ ...prev, goal: event.target.value }))}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none"
              >
                <option value="Maintain">Maintain</option>
                <option value="Lose">Lose</option>
                <option value="Gain">Gain</option>
              </select>
            </label>
          </div>
          <div className="mt-4 rounded-[24px] bg-slate-900 px-5 py-4 text-sm text-slate-300">
            <p>Profile updates are saved locally in your current session and can be expanded into a real backend later.</p>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 px-6 py-8 text-center text-sm text-slate-300">
        <p>© 2026 Nutrition Assistant. Your complete wellness workspace.</p>
      </footer>
    </div>
  );
};

export default Dashboard;
