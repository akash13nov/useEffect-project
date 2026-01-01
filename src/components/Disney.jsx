import React from "react";

const Disney = (props) => {
  return (
    <div className="w-full max-w-4xl bg-white/90 backdrop-blur rounded-[18px] shadow-lg overflow-hidden">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-1/2">
          <img
            src={props.char.imageUrl}
            alt={props.char.name}
            className="w-full h-[300px] object-cover"
          />
        </div>

        <div className="md:w-1/2 p-7 flex flex-col justify-center">
          <span className="text-xs uppercase tracking-widest text-[#6b7280] mb-2">
            {props.char.name}
          </span>

          <h2 className="text-3xl font-bold text-gray-900 mb-1">
            {props.char.films.join(", ") || "N/A"}
          </h2>

          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            {props.char.tvShows.join(", ") || "N/A"}
          </h3>

          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            {props.char.videoGames.join(", ") || "N/A"}
          </p>

          <button className="self-start px-6 py-2.5 text-sm font-semibold text-white bg-gray-900 rounded-full hover:bg-gray-800 transition">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default Disney;
