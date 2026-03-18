import { useState } from "react";
import { createPin } from "../services/api.service";

function CreatePin() {
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ only preview here (NO API CALL)
  const handleImageUpload = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
      setImage(URL.createObjectURL(selectedFile));
    }
  };

  // ✅ actual API call here
  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    try {
      if (!file) throw new Error("Image is required");
      if (!title) throw new Error("Title is required");

      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("image", file);

      const res = await createPin(formData);

      if (!res) throw new Error("Failed to create pin");

      // ✅ reset form
      setImage(null);
      setFile(null);
      setTitle("");
      setDescription("");

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex justify-center py-8 px-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-md p-4 grid md:grid-cols-2 gap-8">
        {/* Image Upload */}
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl p-6">

          {image ? (
            <img
              src={image}
              alt="preview"
              className="rounded-xl max-h-[300px] object-cover"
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

        {/* Form */}
        <div className="flex flex-col gap-5">

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add your title"
            className="text-3xl font-semibold outline-none border-b pb-2"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Tell everyone what your Pin is about"
            className="resize-none outline-none border rounded-lg p-3 h-28"
          />

          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-full disabled:opacity-50"
          >
            {loading ? "Publishing..." : "Publish"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreatePin;