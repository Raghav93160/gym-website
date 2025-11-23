
const Pricing = () => {
  const pricing = [
    {
      imgURL:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVf3ajkrQA9vzxjj_LYYKfqNviciQ6vdjZuA&s",
      title: "QUARTERLY",
      price: "18,000",
      length: "3 Months",
      popular: false,
    },
    {
      imgURL:
        "https://hips.hearstapps.com/hmg-prod/images/gettyimages-649768690-1555623400.jpg?crop=0.669xw:1.00xh;0.173xw,0&resize=1200:*",
      title: "HALF-YEARLY",
      price: "34,000",
      length: "6 Months",
      popular: true, // Highlight this one
    },
    {
      imgURL:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr-r1FzEBqiu2xfAmIc_-QFatTGo_2HeWPSA&s",
      title: "YEARLY",
      price: "64,000",
      length: "12 Months",
      popular: false,
    },
  ];

  return (
    <section className="bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white py-20 px-6 md:px-12 lg:px-20">
      {/* Section Title */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold text-yellow-400 tracking-wider drop-shadow-lg">
          PRICING PLANS
        </h1>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg">
          Fuel your fitness journey with flexible plans designed to keep you
          moving, motivated, and unstoppable.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {pricing.map((plan, index) => (
          <div
            key={index}
            className={`relative bg-gray-800 rounded-2xl overflow-hidden shadow-xl transform transition-all hover:-translate-y-3 hover:shadow-yellow-400/40 ${
              plan.popular ? "border-2 border-yellow-400 scale-105" : ""
            }`}
          >
            {/* Background Image */}
            <div className="h-40 w-full overflow-hidden">
              <img
                src={plan.imgURL}
                alt={plan.title}
                className="w-full h-full object-cover transform hover:scale-110 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-8 text-center">
              {plan.popular && (
                <span className="absolute top-3 right-3 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  RECOMMENDED
                </span>
              )}

              {/* Title */}
              <h2 className="text-2xl font-bold text-yellow-400 mb-3">
                {plan.title}
              </h2>

              {/* Price */}
              <p className="text-4xl font-extrabold mb-4">
                ₹{plan.price}
                <span className="block text-sm text-gray-400 font-medium mt-1">
                  {plan.length}
                </span>
              </p>

              {/* Button */}
              <button className="bg-yellow-400 text-gray-900 font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-yellow-300 hover:shadow-yellow-400/50 transition-all duration-300">
                Get Started
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
