import { useState } from 'react';
import Unavbar from './User/UnavBar';

const Suggestion = () => {
  const [formData, setFormData] = useState({
    age: '',
    height: '',
    weight: '',
    goal: 'maintain',
    activity: 'moderate',
  });
  const [suggestion, setSuggestion] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getDietPlan = (bmi, goal, activity) => {
    const activityTip = activity === 'low'
      ? 'Keep movement light but consistent with short walks and stretching.'
      : activity === 'high'
        ? 'Support your active routine with balanced meals and hydration around workouts.'
        : 'Aim for daily movement and steady activity to support your goals.';

    if (goal === 'gain') {
      return {
        title: 'Healthy Weight Gain Plan',
        meals: [
          { meal: 'Breakfast', item: 'Oatmeal with banana, peanut butter, and a glass of milk.' },
          { meal: 'Lunch', item: 'Chicken rice bowl with avocado and a side of roasted vegetables.' },
          { meal: 'Dinner', item: 'Salmon, quinoa, and a generous serving of steamed greens.' },
          { meal: 'Snack', item: 'Trail mix, yogurt, or a smoothie with fruit and nuts.' },
        ],
        tips: [
          'Add healthy calories through nuts, seeds, and dairy.',
          'Eat regularly and keep your meals protein-rich.',
          activityTip,
        ],
      };
    }

    if (goal === 'lose') {
      return {
        title: 'Weight Loss Support Plan',
        meals: [
          { meal: 'Breakfast', item: 'Vegetable omelette with whole-grain toast and fruit.' },
          { meal: 'Lunch', item: 'Turkey wrap with greens, hummus, and sliced vegetables.' },
          { meal: 'Dinner', item: 'Baked chicken, roasted vegetables, and a small portion of brown rice.' },
          { meal: 'Snack', item: 'Cucumber, carrot sticks, or a bowl of yogurt.' },
        ],
        tips: [
          'Choose smaller portions and avoid frequent snacking on processed foods.',
          'Include vegetables in every meal for fullness.',
          activityTip,
        ],
      };
    }

    if (bmi < 18.5) {
      return {
        title: 'Balanced Maintenance Plan',
        meals: [
          { meal: 'Breakfast', item: 'Greek yogurt with berries, granola, and a boiled egg.' },
          { meal: 'Lunch', item: 'Grilled chicken salad with quinoa and olive oil dressing.' },
          { meal: 'Dinner', item: 'Lean protein such as tofu or fish with brown rice and vegetables.' },
          { meal: 'Snack', item: 'Apple slices with peanut butter or a small handful of nuts.' },
        ],
        tips: [
          'Keep portions balanced and include protein in each meal.',
          'Stay hydrated and keep your meals varied.',
          activityTip,
        ],
      };
    }

    if (bmi < 25) {
      return {
        title: 'Balanced Maintenance Plan',
        meals: [
          { meal: 'Breakfast', item: 'Greek yogurt with berries, granola, and a boiled egg.' },
          { meal: 'Lunch', item: 'Grilled chicken salad with quinoa and olive oil dressing.' },
          { meal: 'Dinner', item: 'Lean protein such as tofu or fish with brown rice and vegetables.' },
          { meal: 'Snack', item: 'Apple slices with peanut butter or a small handful of nuts.' },
        ],
        tips: [
          'Keep portions balanced and include protein in each meal.',
          'Stay active with daily movement or light exercise.',
          activityTip,
        ],
      };
    }

    if (bmi < 30) {
      return {
        title: 'Balanced Maintenance Plan',
        meals: [
          { meal: 'Breakfast', item: 'Vegetable omelette with whole-grain toast and fruit.' },
          { meal: 'Lunch', item: 'Turkey wrap with greens, hummus, and sliced vegetables.' },
          { meal: 'Dinner', item: 'Baked chicken, roasted vegetables, and a small portion of brown rice.' },
          { meal: 'Snack', item: 'Cucumber, carrot sticks, or a bowl of yogurt.' },
        ],
        tips: [
          'Choose smaller portions and avoid frequent snacking on processed foods.',
          'Include vegetables in every meal for fullness.',
          activityTip,
        ],
      };
    }

    return {
      title: 'Weight Management Care Plan',
      meals: [
        { meal: 'Breakfast', item: 'Scrambled eggs with spinach and a small serving of oats.' },
        { meal: 'Lunch', item: 'Lean chicken soup with vegetables and a side salad.' },
        { meal: 'Dinner', item: 'Steamed fish, roasted vegetables, and a light portion of whole grains.' },
        { meal: 'Snack', item: 'Fresh fruit or a low-fat yogurt cup.' },
      ],
      tips: [
        'Focus on high-fiber foods and avoid sugary drinks.',
        'Aim for regular meal times and consistent hydration.',
        activityTip,
      ],
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const heightInM = parseFloat(formData.height) / 100;
    const weight = parseFloat(formData.weight);
    const bmi = weight / (heightInM * heightInM);

    let category = '';
    if (formData.goal === 'gain') {
      category = 'This plan is designed to support healthy weight gain with nutrient-dense meals.';
    } else if (formData.goal === 'lose') {
      category = 'This plan supports steady weight loss while keeping meals balanced and satisfying.';
    } else if (bmi < 18.5) {
      category = 'You are underweight. This plan focuses on healthy weight gain with balanced meals.';
    } else if (bmi >= 18.5 && bmi < 25) {
      category = 'You have a healthy weight. This plan helps you maintain a balanced diet.';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'You are overweight. This plan supports gradual weight loss with balanced meals.';
    } else {
      category = 'You are obese. This plan focuses on healthier habits and portion control.';
    }

    setSuggestion({
      bmi: bmi.toFixed(1),
      category,
      goal: formData.goal,
      activity: formData.activity,
      plan: getDietPlan(bmi, formData.goal, formData.activity),
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-amber-100 text-slate-800 flex flex-col">
      <Unavbar />

      <div className="flex-grow px-6 py-10 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-[0_20px_80px_rgba(180,27,70,0.12)] backdrop-blur lg:grid-cols-[0.95fr_1.05fr] lg:p-10">
          <div className="rounded-[28px] bg-gradient-to-br from-[#b21b46] to-[#f97316] p-8 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-100">Personalized plans</p>
            <h2 className="mt-3 text-3xl font-black leading-tight">Get a nutrition guide shaped around your goals.</h2>
            <p className="mt-4 text-base text-rose-50/90">
              Share a few details and we’ll build a plan that supports your energy, body, and routine.
            </p>

            <div className="mt-8 rounded-[24px] bg-white/15 p-5 backdrop-blur">
              <p className="text-sm font-semibold text-rose-100">Why it helps</p>
              <ul className="mt-3 space-y-2 text-sm text-rose-50/90">
                <li>• Balanced meals for changing routines</li>
                <li>• Practical ideas you can actually follow</li>
                <li>• A healthier path without overthinking</li>
              </ul>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Age (years)</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Height (cm)</label>
                  <input
                    type="number"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Weight (kg)</label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">Goal</label>
                  <select
                    name="goal"
                    value={formData.goal}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                  >
                    <option value="maintain">Maintain weight</option>
                    <option value="lose">Lose weight</option>
                    <option value="gain">Gain weight</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Activity level</label>
                <select
                  name="activity"
                  value={formData.activity}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-100"
                >
                  <option value="low">Low</option>
                  <option value="moderate">Moderate</option>
                  <option value="high">High</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#b21b46] py-3 font-semibold text-white transition hover:bg-[#a1183f]"
              >
                Get my suggestion
              </button>
            </form>

            {suggestion && (
              <div className="mt-8 rounded-[24px] border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#b21b46] px-3 py-1 text-sm font-semibold text-white">BMI {suggestion.bmi}</span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700 capitalize">Goal: {suggestion.goal}</span>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700 capitalize">Activity: {suggestion.activity}</span>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-slate-900">Your personal plan</h3>
                <p className="mt-2 text-slate-600">{suggestion.category}</p>

                <div className="mt-5 rounded-[20px] border border-white/70 bg-white p-5 shadow-sm">
                  <h4 className="text-lg font-semibold text-[#b21b46]">{suggestion.plan.title}</h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {suggestion.plan.meals.map((meal) => (
                      <li key={meal.meal} className="leading-6">
                        <span className="font-semibold text-[#b21b46]">{meal.meal}:</span> {meal.item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4">
                    <h5 className="font-semibold text-slate-700">Helpful tips</h5>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                      {suggestion.plan.tips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <footer className="bg-slate-900 px-6 py-8 text-center text-sm text-slate-300">
        <p>© 2026 Nutrition Assistant. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Suggestion;
