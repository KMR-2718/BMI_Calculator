import { useState } from "react";

export default function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (!h || !w || h <= 0 || w <= 0) {
      alert("Please enter valid height and weight.");
      return;
    }

    const heightInMeters = h / 100;
    const bmiValue = (w / (heightInMeters ** 2)).toFixed(1);

    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setCategory("Underweight");
    } else if (bmiValue < 25) {
      setCategory("Normal Weight");
    } else if (bmiValue < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  const resetFields = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setCategory("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-100 to-indigo-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md backdrop-blur-xl bg-white/80 border border-white/50 shadow-2xl rounded-3xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center text-white">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center text-3xl">
            🩺
          </div>

          <h1 className="text-3xl font-bold">
            BMI Calculator
          </h1>

          <p className="text-blue-100 mt-2">
            Track your Body Mass Index instantly
          </p>
        </div>

        <div className="p-6 space-y-5">

          {/* Height */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Height (cm)
            </label>

            <input
              type="number"
              placeholder="e.g. 175"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          {/* Weight */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Weight (kg)
            </label>

            <input
              type="number"
              placeholder="e.g. 70"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={calculateBMI}
              className="py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
            >
              Calculate
            </button>

            <button
              onClick={resetFields}
              className="py-3 rounded-2xl border border-slate-300 bg-white text-slate-700 font-semibold hover:bg-slate-100 transition-all duration-300"
            >
              Reset
            </button>
          </div>

          {/* Result */}
          {bmi && (
            <div className="mt-6 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 text-center shadow-sm">

              <p className="text-slate-500 font-medium">
                Your BMI Score
              </p>

              <h2 className="text-6xl font-extrabold text-blue-600 mt-2">
                {bmi}
              </h2>

              <span
                className={`inline-block mt-4 px-4 py-2 rounded-full text-sm font-semibold
                  ${
                    category === "Underweight"
                      ? "bg-yellow-100 text-yellow-700"
                      : category === "Normal Weight"
                      ? "bg-green-100 text-green-700"
                      : category === "Overweight"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-red-100 text-red-700"
                  }`}
              >
                {category}
              </span>

              {/* BMI Scale */}
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Underweight</span>
                  <span>&lt; 18.5</span>
                </div>

                <div className="flex justify-between">
                  <span>Normal</span>
                  <span>18.5 – 24.9</span>
                </div>

                <div className="flex justify-between">
                  <span>Overweight</span>
                  <span>25 – 29.9</span>
                </div>

                <div className="flex justify-between">
                  <span>Obese</span>
                  <span>30+</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-6 h-3 w-full rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500
                    ${
                      category === "Underweight"
                        ? "w-1/4 bg-yellow-500"
                        : category === "Normal Weight"
                        ? "w-2/4 bg-green-500"
                        : category === "Overweight"
                        ? "w-3/4 bg-orange-500"
                        : "w-full bg-red-500"
                    }`}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}