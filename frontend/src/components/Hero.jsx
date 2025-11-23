const Hero = () => {
  return (
    <section className="hero bg-[url('https://images.unsplash.com/photo-1594737625785-cb44e8f6b7db?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center h-screen flex items-center justify-center text-white relative">
      {/* Overlay with texture + opacity */}
      <div className="absolute inset-0">
        <div className="w-full h-full bg-[url('https://t3.ftcdn.net/jpg/04/29/35/62/360_F_429356296_CVQ5LkC6Pl55kUNLqLisVKgTw9vjyif1.jpg')] bg-cover bg-center opacity-60"></div>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Title */}
        <div className="title space-y-2">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-widest">
            LET&apos;S
          </h1>
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-widest text-yellow-400">
            GET
          </h1>
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-widest">
            MOVING
          </h1>
        </div>

        {/* Subtitle */}
        <div className="sub-title mt-6">
          <p className="text-lg md:text-2xl font-light tracking-wide">
            Your Journey to Fitness Starts Here
          </p>
        </div>

        {/* CTA Button */}
        <div className="mt-10">
          <button className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold text-lg shadow-lg hover:bg-yellow-300 transition">
            Join Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
