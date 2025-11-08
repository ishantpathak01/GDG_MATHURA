import React, { useEffect, useState } from "react";
import Footer from "./Footer";

function FullTeamPage() {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const fullTeam = [
    { img: "/Static/EventGallery/eventgallery.webp" },
    { img: "/Static/EventGallery/eventgallery1.webp" },
    { img: "/Static/EventGallery/eventgallery2.webp" },
    { img: "/Static/EventGallery/eventgallery3.webp" },
    { img: "/Static/EventGallery/eventgallery4.webp" },
    { img: "/Static/EventGallery/eventgallery5.webp" },
  ];

  return (
    <>
      <section className="text-black text-center py-16 px-6 min-h-screen">
        <h2 className="text-4xl font-bold mb-10">Event Gallery</h2>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {fullTeam.map((item, index) => (
            <div
              key={index}
              onClick={() => setSelectedImage(item.img)}
              className="cursor-pointer transform transition-transform duration-300 hover:scale-105"
            >
              <img
                src={item.img}
                alt={`Event ${index + 1}`}
                className="w-[380px] h-[300px] md:w-[420px] md:h-[320px] object-cover rounded-2xl shadow-2xl border border-gray-300"
              />
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-w-5xl w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Full View"
                className="w-full h-auto rounded-xl shadow-2xl"
              />
              <button
                className="absolute top-3 right-3 text-white text-3xl bg-black bg-opacity-50 hover:bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center transition"
                onClick={() => setSelectedImage(null)}
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default FullTeamPage;
