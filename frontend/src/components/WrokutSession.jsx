
const WorkoutSession = () => {
  return (
    <section className="workout_session bg-gray-900 text-white py-16 px-6 md:px-12 lg:px-20">
      {/* Top Workout Session */}
      <div className="wrapper grid md:grid-cols-2 gap-12 items-center mb-20">
        {/* Text */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 mb-6">
            TOP WORKOUT SESSION
          </h1>
          <p className="text-gray-300 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam
            distinctio doloremque omnis! Quas odit eligendi eum, molestias
            reiciendis laudantium nisi.
          </p>
        </div>

        {/* Image */}
        <div>
          <img
            className="rounded-2xl shadow-lg w-full object-cover"
            src="https://images.pexels.com/photos/1431283/pexels-photo-1431283.jpeg?cs=srgb&dl=pexels-anush-1431283.jpg&fm=jpg"
            alt="Workout"
          />
        </div>
      </div>

      {/* Featured Bootcamps */}
      <div className="wrapper text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 mb-6">
          FEATURED BOOTCAMPS
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto mb-12">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam sint
          sed, consequuntur corporis quos corrupti incidunt at beatae pariatur
          aliquam!
        </p>

        {/* Bootcamps Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {Array(4)
            .fill(0)
            .map((_, i) => (
              <div
                key={i}
                className="bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-yellow-400/40 transition transform hover:-translate-y-2"
              >
                <h4 className="font-bold text-lg mb-3">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Impedit, provident!
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Labore quod assumenda excepturi quae nisi cupiditate fugiat in
                  autem dignissimos enim!
                </p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default WorkoutSession;
 