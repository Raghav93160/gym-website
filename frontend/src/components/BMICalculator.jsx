import { useState } from "react";
import { toast } from "react-toastify";

const BMICalculator = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState("");
  const [bmi, setBmi] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    if (!height || !weight || !gender) {
      toast.error("Please enter valid height, weight, and gender");
      return;
    }

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      toast.warning(
        "You are underweight. Consider seeking advice from a healthcare provider"
      );
    } else if (bmiValue >= 18.5 && bmiValue < 24.9) {
      toast.success("You have normal weight. Keep maintaining a healthy lifestyle");
    } else if (bmiValue >= 25 && bmiValue < 29.9) {
      toast.warning(
        "You are overweight. Consider seeking advice from a healthcare provider"
      );
    } else {
      toast.error(
        "You are in the obese range. It is recommended to seek advice from a healthcare specialist."
      );
    }
  };

  return (
    <section className="bg-gray-900 text-white py-12 px-6">
      <h1 className="text-4xl font-extrabold text-center text-yellow-400 mb-10 tracking-widest">
        BMI CALCULATOR
      </h1>

      <div className="container mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Form */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
          <form onSubmit={calculateBMI} className="space-y-6">
            <div>
              <label className="block mb-1 font-medium">Height (cm)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full p-3 rounded bg-gray-900 border border-gray-700 focus:border-yellow-400 outline-none"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Weight (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full p-3 rounded bg-gray-900 border border-gray-700 focus:border-yellow-400 outline-none"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full p-3 rounded bg-gray-900 border border-gray-700 focus:border-yellow-400 outline-none"
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-400 text-gray-900 font-semibold py-3 rounded-lg hover:bg-yellow-300 transition"
            >
              Calculate BMI
            </button>
          </form>

          {/* Result */}
          {bmi && (
            <div className="mt-6 text-center">
              <p className="text-lg font-medium">Your BMI is:</p>
              <p className="text-3xl font-extrabold text-yellow-400">{bmi}</p>
            </div>
          )}
        </div>

        {/* Image */}
        <div className="flex justify-center">
          <img
            src="https://fullbmicalculator.com/wp-content/uploads/2025/07/fitness-scale-hands-man-gym-bmi-for-men-bmi-calculator.webp"
            alt="BMI"
            className="rounded-xl shadow-lg max-h-[400px] object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;
 