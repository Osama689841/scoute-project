import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    email: "",
    phone: "",
    facilityNameEn: "",
    facilityNameAr: "",
    descriptionEn: "",
    descriptionAr: "",
    password: "",
    confirmPassword: "",
    latitude: "",
    longitude: "",
    vatNumber: "",
    hasVat: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Registered Successfully 🎉");
  };

  return (
    <div className="min-h-screen bg-[#f6f8fb] p-6">
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-blue-600 mb-2">Scout</h1>
        <h2 className="text-2xl font-semibold">Sign Up</h2>
        <p className="text-gray-500">
          Fill up the details to create your account with us
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <Input
          label="Email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />

        <div>
          <label className="text-sm text-gray-600">Facility Logo</label>
          <input
            type="file"
            className="mt-2 w-full border rounded-lg p-2 bg-white"
          />
        </div>

        <div>
          <label className="text-sm text-gray-600">
            Is your facility registered in VAT?
          </label>
          <div className="flex gap-4 mt-2">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="hasVat"
                value="yes"
                onChange={handleChange}
              />
              Yes
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="hasVat"
                value="no"
                onChange={handleChange}
              />
              No
            </label>
          </div>
        </div>

        <Input
          label="Mobile Number"
          name="phone"
          value={form.phone}
          onChange={handleChange}
        />

        <Input
          label="Facility Name (Arabic)"
          name="facilityNameAr"
          value={form.facilityNameAr}
          onChange={handleChange}
        />

        <Input
          label="VAT Number"
          name="vatNumber"
          value={form.vatNumber}
          onChange={handleChange}
        />
        <Input
          label="Facility Name (English)"
          name="facilityNameEn"
          value={form.facilityNameEn}
          onChange={handleChange}
        />
        <Input
          label="Description (Arabic)"
          name="descriptionAr"
          value={form.descriptionAr}
          onChange={handleChange}
        />

        {/* Description EN */}
        <Input
          label="Description (English)"
          name="descriptionEn"
          value={form.descriptionEn}
          onChange={handleChange}
        />

        {/* Password */}
        <Input
          label="New Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />

        {/* Confirm Password */}
        <Input
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          value={form.confirmPassword}
          onChange={handleChange}
        />

        {/* Latitude */}
        <Input
          label="Latitude"
          name="latitude"
          value={form.latitude}
          onChange={handleChange}
        />
        <Input
          label="Longitude"
          name="longitude"
          value={form.longitude}
          onChange={handleChange}
        />

    
        <div className="md:col-span-2 lg:col-span-2">
          <div className="w-full h-48 rounded-xl overflow-hidden border">
            <iframe
              title="map"
              src="https://maps.google.com/maps?q=riyadh&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
            />
          </div>
        </div>

  
        <div className="md:col-span-2 lg:col-span-3">
          <button className="bg-blue-600 text-white px-10 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
            Sign Up
          </button>
        </div>
      </form>
      <p className="text-center text-gray-400 mt-10">
        2024 All Rights Reserved ©Scout
      </p>

      <p className="text-center mt-2">
        <Link to="/login" className="text-blue-600">
          Back to Login
        </Link>
      </p>
    </div>
  );
}

function Input({
  label,
  name,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  name: string;
  value: string;
  onChange: any;
  type?: string;
}) {
  return (
    <div>
      <label className="text-sm text-gray-600">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder="Start typing..."
        className="mt-2 w-full border-b bg-transparent py-2 focus:outline-none focus:border-blue-500"
      />
    </div>
  );
}

 