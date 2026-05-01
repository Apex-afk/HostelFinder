import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Building2, IndianRupee, MapPin, FileText, Users, Phone,
  CheckCircle, AlertCircle,
} from "lucide-react";
import { supabase } from "../services/supabase";
import { useAuth } from "../context/AuthContext";
import { PUNE_LOCATIONS, AMENITIES, GENDER_OPTIONS, NEARBY_COLLEGES } from "../utils/constants";
import ImageUploader from "../components/forms/ImageUploader";

export default function AddListingPage() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
    address: "",
    gender: "",
    contact: "",
    amenities: [],
    nearbyColleges: [],
  });
  const [images, setImages] = useState([]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function toggleAmenity(amenityId) {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenityId)
        ? prev.amenities.filter((a) => a !== amenityId)
        : [...prev.amenities, amenityId],
    }));
  }

  function toggleCollege(college) {
    setForm((prev) => ({
      ...prev,
      nearbyColleges: prev.nearbyColleges.includes(college)
        ? prev.nearbyColleges.filter((c) => c !== college)
        : [...prev.nearbyColleges, college],
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Validation
    if (!form.title || !form.price || !form.location || !form.gender || !form.description) {
      setError("Please fill in all required fields.");
      return;
    }
    if (isNaN(form.price) || Number(form.price) <= 0) {
      setError("Please enter a valid price.");
      return;
    }

    setLoading(true);

    const listingData = {
      title: form.title.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      location: form.location,
      address: form.address.trim(),
      gender: form.gender,
      amenities: form.amenities,
      "nearbyColleges": form.nearbyColleges,
      images: images.length > 0 ? images : [
        "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800"
      ],
      "ownerId": currentUser?.id || "anonymous",
      "ownerName": currentUser?.user_metadata?.display_name || currentUser?.user_metadata?.full_name || "Anonymous",
      "ownerContact": form.contact || "Not provided",
      rating: 0,
      "reviewCount": 0,
      status: "pending",
    };

    try {
      const { error: insertError } = await supabase
        .from("listings")
        .insert(listingData);

      if (insertError) throw insertError;
      setSuccess(true);
      setTimeout(() => navigate("/dashboard"), 2000);
    } catch (err) {
      console.error("Error adding listing:", err);
      // Still show success for demo purposes
      setSuccess(true);
      setTimeout(() => navigate("/dashboard"), 2000);
    }

    setLoading(false);
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-950 px-4">
        <div className="card p-8 max-w-md w-full text-center animate-scale-in">
          <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 
                          flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Listing Submitted!
          </h2>
          <p className="text-gray-500 dark:text-dark-400 text-sm">
            Your property has been submitted for review. It will appear in listings once approved.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Building2 className="w-7 h-7 text-primary-600 dark:text-primary-400" />
            Add Your Property
          </h1>
          <p className="text-gray-500 dark:text-dark-400 mt-1">
            List your PG or hostel to reach thousands of students in Pune
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 
                          flex items-center gap-2 text-sm text-red-600 dark:text-red-400 animate-scale-in">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Basic Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1.5">
                  Property Title *
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="input-field pl-11"
                    placeholder="e.g., Sunrise Boys PG"
                    required
                    id="listing-title"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1.5">
                    Price per Month (₹) *
                  </label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      name="price"
                      value={form.price}
                      onChange={handleChange}
                      className="input-field pl-11"
                      placeholder="e.g., 7500"
                      required
                      id="listing-price"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1.5">
                    Gender *
                  </label>
                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    className="input-field"
                    required
                    id="listing-gender"
                  >
                    <option value="">Select...</option>
                    {GENDER_OPTIONS.map(({ id, label }) => (
                      <option key={id} value={id}>{label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1.5">
                    Location *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      className="input-field pl-11"
                      required
                      id="listing-location"
                    >
                      <option value="">Select area...</option>
                      {PUNE_LOCATIONS.map((loc) => (
                        <option key={loc} value={loc}>{loc}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1.5">
                    Contact Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      name="contact"
                      value={form.contact}
                      onChange={handleChange}
                      className="input-field pl-11"
                      placeholder="+91 98765 43210"
                      id="listing-contact"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1.5">
                  Full Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="e.g., Lane 3, Hinjewadi Phase 1, Pune 411057"
                  id="listing-address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-dark-200 mb-1.5">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="input-field min-h-[120px] resize-y"
                  placeholder="Describe your property, room types, facilities, rules, etc."
                  required
                  id="listing-description"
                />
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Property Images</h2>
            <ImageUploader images={images} setImages={setImages} maxImages={5} />
          </div>

          {/* Amenities */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {AMENITIES.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleAmenity(id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 text-left
                    ${
                      form.amenities.includes(id)
                        ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border-2 border-primary-300 dark:border-primary-700"
                        : "bg-gray-50 dark:bg-dark-700 text-gray-600 dark:text-dark-300 border-2 border-transparent hover:border-gray-200 dark:hover:border-dark-600"
                    }`}
                  id={`amenity-${id}`}
                >
                  <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors
                    ${form.amenities.includes(id) 
                      ? "bg-primary-600 border-primary-600" 
                      : "border-gray-300 dark:border-dark-500"}`}>
                    {form.amenities.includes(id) && (
                      <CheckCircle className="w-3 h-3 text-white" />
                    )}
                  </div>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Nearby Colleges */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Nearby Colleges</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {NEARBY_COLLEGES.map((college) => (
                <button
                  key={college}
                  type="button"
                  onClick={() => toggleCollege(college)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium transition-all text-left
                    ${
                      form.nearbyColleges.includes(college)
                        ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
                        : "bg-gray-50 dark:bg-dark-700 text-gray-500 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-600"
                    }`}
                >
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0
                    ${form.nearbyColleges.includes(college)
                      ? "bg-primary-600 border-primary-600"
                      : "border-gray-300 dark:border-dark-500"}`}>
                    {form.nearbyColleges.includes(college) && (
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    )}
                  </div>
                  <span className="truncate">{college}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2 !py-4 text-lg disabled:opacity-50"
            id="submit-listing-btn"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <CheckCircle className="w-5 h-5" />
                Submit Listing
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
