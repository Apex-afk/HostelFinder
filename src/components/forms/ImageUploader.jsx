import { useState, useRef } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { supabase } from "../../services/supabase";

export default function ImageUploader({ images, setImages, maxImages = 5 }) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  async function handleFiles(files) {
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files).slice(0, maxImages - images.length);
    if (fileArray.length === 0) return;

    setUploading(true);

    // Try to upload to Supabase Storage, fall back to local preview URLs
    const newUrls = [];
    for (const file of fileArray) {
      try {
        const fileName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
        const { data, error } = await supabase.storage
          .from("listing-images")
          .upload(`listings/${fileName}`, file);

        if (error) throw error;

        // Get public URL
        const { data: urlData } = supabase.storage
          .from("listing-images")
          .getPublicUrl(`listings/${fileName}`);

        newUrls.push(urlData.publicUrl);
      } catch (err) {
        console.warn("Supabase Storage unavailable, using local preview:", err.message);
        // Fallback: use local object URL for preview
        newUrls.push(URL.createObjectURL(file));
      }
    }

    setImages((prev) => [...prev, ...newUrls]);
    setUploading(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  }

  function removeImage(index) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div>
      {/* Drop zone */}
      <div
        className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 cursor-pointer
          ${
            dragOver
              ? "border-primary-500 bg-primary-50 dark:bg-primary-900/10"
              : "border-gray-300 dark:border-dark-600 hover:border-primary-400 hover:bg-gray-50 dark:hover:bg-dark-800"
          }
          ${images.length >= maxImages ? "opacity-50 pointer-events-none" : ""}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        {uploading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-3 border-primary-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-gray-500 dark:text-dark-400">Uploading...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-primary-100 dark:bg-primary-900/30 
                            flex items-center justify-center">
              <Upload className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-dark-200">
                Drop images here or click to browse
              </p>
              <p className="text-xs text-gray-400 dark:text-dark-500 mt-1">
                JPG, PNG, WebP • Max {maxImages} images
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Preview grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mt-4">
          {images.map((url, index) => (
            <div key={index} className="relative group aspect-square rounded-xl overflow-hidden border border-gray-200 dark:border-dark-600">
              <img
                src={url}
                alt={`Upload ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-1.5 right-1.5 p-1 rounded-full bg-red-500 text-white 
                           opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
              >
                <X className="w-3 h-3" />
              </button>
              {index === 0 && (
                <span className="absolute bottom-1.5 left-1.5 text-[10px] font-semibold text-white 
                                 bg-black/50 px-2 py-0.5 rounded-full">
                  Cover
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
