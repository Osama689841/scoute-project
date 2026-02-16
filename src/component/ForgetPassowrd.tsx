
import { useState } from "react";
import { Link } from "react-router-dom";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
export default function ForgetPassword() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const numbersOnly = /^\d+$/;
    if (!numbersOnly.test(phone)) {
      setError("please enter your number");
      return;
    }

    setError("");
    alert("the code has been sent");
  };

  return (
    
    <div className="flex h-screen w-full">

      <div className="w-full md:w-1/2 flex items-center justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-bold mb-4">Forget Password</h2>

          <form onSubmit={handleSubmit}>
            <PhoneInput
              country="eg"
              value={phone}
              onChange={(value) => setPhone(value)}
              inputClass="!w-full !py-3 !pl-14 !border !rounded-lg"
              buttonClass="!border-0"
            />

            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}

            <button className="bg-blue-600 text-white py-3 rounded-lg w-full mt-4">
              Send Code
            </button>
          </form>

          <p className="text-sm text-center mt-4">
            <Link to="/login" className="text-blue-600">
              Back to Login
            </Link>
          </p>
        </div>
      </div>

      <div className="hidden md:block md:w-1/2 relative">
        <img
          src="/scoutephoto.jpeg"
          alt="stadium"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

    </div>
  );
}
