import React from 'react';

const Contact = () => {
  return (
    <div className="md:py-10 md:px-32 bg-linear-to-r from-black/90 to-gray-800 p-4">
      <div className=" text-white p-8 rounded-2xl shadow-2xl border-[0.5px] border-gray-200 bg-linear-to-l from-blue-400 to-gray-900">
        <h2 className="text-center font-bold text-4xl mb-5">
          Get in Touch with <span className="text-red-500">Zaptro</span>
        </h2>
        <div className="md:flex justify-between">
          <div className="md:mb-0 mb-10">
            <h2 className="text-2xl font-semibold mb-2">Contact Info</h2>
            <p className="text-gray-300">
              Have a question or need support? We're here to help you with your
              electronics journey.
            </p>
            <div className="mt-8">
              <p>
                <span className="font-bold">📍Address:</span> 123 Tech Lane,
                Rajshahi, Bangladesh
              </p>
              <p>
                <span className="font-bold">📧 Email:</span> mdtarekr@gmail.com
              </p>
              <p>
                <span className="font-bold">📞 Phone:</span> +888 0178979-6062
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-10 md:w-[450px] w-full">
            <div className="flex flex-col w-full">
              <label className="text-lg" htmlFor="name">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                placeholder="Tarek Rahman"
                className="py-2 px-2 rounded-md
                "
              />
            </div>
            <div className="flex flex-col w-full">
              <label className="text-lg" htmlFor="email">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="mdtarekr@gmail.com"
                className="py-2 px-2 rounded-md
                "
              />
            </div>
            <div className="flex flex-col w-full">
              <label className="text-lg" htmlFor="textarea">
                Your Message
              </label>
              <textarea
                className="bg-gray-600 h-32 rounded-md px-2 py-1"
                name="textarea"
                placeholder="Typeing your message..."
              ></textarea>
            </div>
            <div className="w-full">
              <button className="bg-linear-to-r from-red-500 to-fuchsia-500 py-2 px-4 rounded-md cursor-pointer w-full font-semibold">
                Send Message 🚀
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
