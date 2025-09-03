"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaPlus } from "react-icons/fa";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [msg, setMsg] = useState("");

  const onSubmit = async (data) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => formData.append(key, data[key]));
    formData.append("image", data.image[0]);

    const res = await fetch("/api/addSchool", {
      method: "POST",
      body: formData,
    });

    if (res.ok) setMsg("✅ School added successfully!");
    else setMsg("❌ Failed to add school. Try again.");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="bg-white/95 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-xl border border-gray-200">
          {/* Header */}
          <h2 className="text-4xl font-extrabold text-center text-indigo-700 mb-6 flex items-center justify-center gap-2">
            <FaPlus className="text-indigo-600" /> Add New School
          </h2>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <input
              {...register("name", { required: true })}
              placeholder="🏫 School Name"
              className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm placeholder-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
            {errors.name && <p className="text-red-500 text-sm">School name is required</p>}

            <input
              {...register("address", { required: true })}
              placeholder="📍 Address"
              className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm placeholder-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />

            <div className="grid grid-cols-2 gap-4">
              <input
                {...register("city", { required: true })}
                placeholder="🏙️ City"
                className="p-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm placeholder-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
              <input
                {...register("state", { required: true })}
                placeholder="🌍 State"
                className="p-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm placeholder-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
              />
            </div>

            <input
              type="number"
              {...register("contact", { required: true })}
              placeholder="📞 Contact"
              className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm placeholder-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />

            <input
              type="email"
              {...register("email_id", { required: true })}
              placeholder="✉️ Email"
              className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm placeholder-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
            {errors.email_id && <p className="text-red-500 text-sm">Valid email is required</p>}

            <input
              type="file"
              {...register("image", { required: true })}
              className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />

            {/* Button */}
            <button className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transform hover:scale-105 transition">
              🚀 Submit
            </button>
          </form>

          {/* Message */}
          {msg && (
            <p
              className={`text-center mt-4 font-medium ${
                msg.includes("✅") ? "text-green-600" : "text-red-600"
              }`}
            >
              {msg}
            </p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
