import { useState } from "react";

function CreatePin() {
  const [image, setImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex justify-center py-10 px-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-md p-8 grid md:grid-cols-2 gap-8">

        <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl p-6">

          {image ? (
            <img
              src={image}
              alt="preview"
              className="rounded-xl max-h-[400px] object-cover"
            />
          ) : (
            <label className="cursor-pointer flex flex-col items-center justify-center text-gray-500">
              <div className="text-5xl mb-3">⬆️</div>
              <p className="font-medium">Click to upload</p>
              <p className="text-sm text-gray-400">PNG, JPG up to 10MB</p>

              <input
                type="file"
                className="hidden"
                onChange={handleImageUpload}
              />
            </label>
          )}
        </div>

        {/* Form Section */}
        <div className="flex flex-col gap-5">

          <input
            type="text"
            placeholder="Add your title"
            className="text-3xl font-semibold outline-none border-b pb-2"
          />

          <textarea
            placeholder="Tell everyone what your Pin is about"
            className="resize-none outline-none border rounded-lg p-3 h-28"
          />

          <input
            type="text"
            placeholder="Add a destination link"
            className="outline-none border rounded-lg p-3"
          />

          <select className="outline-none border rounded-lg p-3">
            <option>Select Board</option>
            <option>Travel</option>
            <option>Design</option>
            <option>Inspiration</option>
          </select>

          <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-full">
            Publish
          </button>

        </div>
      </div>
    </div>
  );
}

export default CreatePin;