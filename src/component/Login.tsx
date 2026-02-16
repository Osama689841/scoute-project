import { Link } from "react-router-dom";
import Side from "./Side";
export default function Login() {
  return (
    <div className="flex h-screen w-full">

      <div className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-16 bg-white">
        <h1 className="text-3xl font-bold text-green-700 mb-6 text-center md:text-left">
          Scout
        </h1>

        <h2 className="text-2xl font-semibold mb-2">Sign In</h2>
        <p className="text-gray-500 mb-6">
          Enter your details to proceed further
        </p>

        <input
          type="text"
          placeholder="Mobile Number"
          className="border rounded-lg p-3 mb-4 w-full"
        />

        <input
          type="password"
          placeholder="Password"
          className="border rounded-lg p-3 mb-4 w-full"
        />

        <div className="flex justify-between items-center mb-6 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" />
            Remember me
          </label>

          <Link to="/forget-password" className="text-blue-600">
  Forget password?
</Link>
        </div>

        <div className="flex gap-4">
          <button className="bg-green-700 text-white px-6 py-3 rounded-lg w-full">
            Sign In
          </button>

      <Link to="/register">
  <button className="bg-blue-600 text-white px-20 py-2 rounded-lg">
    Join Us
  </button>
</Link>
        </div>
      </div>
    <Side/>

    </div>
  );
}

