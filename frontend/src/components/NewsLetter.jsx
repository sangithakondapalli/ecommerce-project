import React from "react";

function NewsLetter() {
  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 mt-10 rounded-xl shadow-sm">

      <div className="text-center max-w-2xl mx-auto">
        {/* TITLE */}
        <p className="text-2xl font-semibold text-gray-900 mb-2">
          Subscribe & Get <span className="text-gray-900">20% Off</span>
        </p>

        {/* SUBTEXT */}
        <p className="text-sm text-gray-600">
          Join our newsletter to receive exclusive offers, product drops,
          and style updates straight to your inbox.
        </p>

        {/* FORM */}
        <form className="flex flex-col sm:flex-row items-center gap-3 mt-8">
          <input
            type="email"
            placeholder="Enter your email"
            required
            className="w-full sm:flex-1 outline-none border border-gray-300 px-4 py-3
                       rounded-md sm:rounded-l-md sm:rounded-r-none text-gray-700
                       focus:ring-2 focus:ring-indigo-500 focus:border-gray-600 transition"
          />

          <button
            type="submit"
            className="bg-gray-800 text-white px-6 py-3 rounded-md sm:rounded-l-none 
                       sm:rounded-r-md font-medium hover:bg-gray-600 transition shadow"
          >
            SUBSCRIBE
          </button>
        </form>
      </div>

    </div>
  );
}

export default NewsLetter;
