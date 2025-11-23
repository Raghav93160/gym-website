
const Gallery = () => {
  const gallery = [
    "https://images.pexels.com/photos/2294361/pexels-photo-2294361.jpeg",
    "https://images.pexels.com/photos/1547248/pexels-photo-1547248.jpeg",
    "https://images.pexels.com/photos/416809/pexels-photo-416809.jpeg",
    "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg",
    "https://images.pexels.com/photos/414029/pexels-photo-414029.jpeg",
    "https://images.pexels.com/photos/1547248/pexels-photo-1547248.jpeg",
    "https://images.pexels.com/photos/221247/pexels-photo-221247.jpeg",
    "https://images.pexels.com/photos/28080/pexels-photo.jpg",
    "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg",
  ];

  return (
    <section className="gallery bg-gray-900 text-white py-16 px-6 md:px-12 lg:px-20">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-yellow-400 mb-12 tracking-widest uppercase">
        BETTER BEATS BEST
      </h1>

      {/* Images Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {gallery.map((element, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-xl shadow-lg group relative"
          >
            {/* Image */}
            <img
              src={element}
              alt="galleryImage"
              className="w-full h-72 object-cover transform group-hover:scale-110 transition duration-500"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition duration-500">
              <p className="text-lg font-semibold text-yellow-400">
                Fitness Vibes 💪
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
