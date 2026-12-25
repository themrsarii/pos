import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const Register = () => {
  const [formFields, setFormFields] = useState({
    businessName: "",
    businessType: "",
    email: "",
    password: "",
    phone: "",
  });

  const { businessName, businessType, email, password, phone } = formFields;
  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormFields({
      ...formFields,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5174/api/user/register-user",
        {
          businessName,
          businessType,
          email,
          password,
          phone,
        },
      );

      localStorage.setItem("user", JSON.stringify(response.data));
      navigate("/home");
      console.log(response.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed!");
    }
  };

  const inputClass =
    "w-full h-10 px-3 rounded-lg border border-gray-200 outline-none text-sm transition focus:border-[#F36B21] focus:ring-2 focus:ring-orange-100 placeholder:text-gray-400";

  const labelClass = "block text-xs font-medium text-gray-700 mb-1";

  return (
    <div className="min-h-screen bg-[#F7F7F5] flex items-center justify-center p-3 md:p-5">
      <div className="w-full max-w-5xl bg-white rounded-2xl overflow-hidden grid md:grid-cols-2 shadow-sm border border-gray-100">
        {/* Branding Panel */}
        <div className="hidden md:flex flex-col justify-between bg-[#F36B21] p-9 lg:p-10 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-2xl font-bold tracking-tight">
              Retail<span className="font-light">spoint</span>
            </h1>
            <p className="text-orange-100 text-xs mt-1">Point of Sale System</p>
          </div>

          <div className="relative z-10 max-w-sm">
            <span className="text-xs font-medium text-orange-100">
              GET STARTED TODAY
            </span>

            <h2 className="text-4xl font-semibold leading-tight mt-4 tracking-tight">
              A smarter way to run your business.
            </h2>

            <p className="text-orange-100 mt-4 leading-6 text-sm">
              Bring your sales, inventory, and business operations together with
              Retailspoint.
            </p>
          </div>

          <div className="absolute -right-24 top-32 w-80 h-80 border border-white/20 rounded-full" />
          <div className="absolute -right-12 top-44 w-56 h-56 border border-white/20 rounded-full" />
          <div className="absolute -left-24 -bottom-32 w-96 h-96 bg-white/10 rounded-full" />

          <p className="relative z-10 text-xs text-orange-100">
            © 2026 Retailspoint. All rights reserved.
          </p>
        </div>

        {/* Compact Register Form */}
        <div className="flex items-center justify-center px-6 py-5 sm:px-10 sm:py-6">
          <div className="w-full max-w-sm">
            <div className="md:hidden mb-5">
              <h1 className="text-2xl font-bold text-gray-900">
                Retail<span className="text-[#F36B21]">spoint</span>
              </h1>
            </div>

            <div className="mb-5">
              <p className="text-xs font-semibold text-[#F36B21] mb-1.5">
                CREATE ACCOUNT
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">
                Get started with us
              </h2>

              <p className="text-gray-500 mt-1.5 text-xs">
                Create your business account to get started.
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-2.5">
              {/* Business Name */}
              <div>
                <label className={labelClass}>Business Name</label>
                <input
                  value={businessName}
                  onChange={handleChange}
                  type="text"
                  name="businessName"
                  placeholder="Enter your business name"
                  className={inputClass}
                />
              </div>

              {/* Business Type */}
              <div>
                <label className={labelClass}>Business Type</label>
                <select
                  value={businessType}
                  onChange={handleChange}
                  name="businessType"
                  className={`${inputClass} bg-white text-gray-600`}
                >
                  <option value="" disabled>
                    Select business type
                  </option>
                  <option value="retail">Retail Store</option>
                  <option value="grocery">Grocery Store</option>
                  <option value="electronics">Electronics Store</option>
                  <option value="clothing">Clothing Store</option>
                  <option value="restaurant">Restaurant / Cafe</option>
                  <option value="pharmacy">Pharmacy</option>
                  <option value="wholesale">Wholesale</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Email */}
              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  value={email}
                  onChange={handleChange}
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>

              {/* Phone */}
              <div>
                <label className={labelClass}>Phone Number</label>
                <input
                  value={phone}
                  onChange={handleChange}
                  type="tel"
                  name="phone"
                  placeholder="03001234567"
                  className={inputClass}
                />
              </div>

              {/* Password */}
              <div>
                <label className={labelClass}>Password</label>
                <input
                  value={password}
                  onChange={handleChange}
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  className={inputClass}
                />
              </div>

              <button className="w-full h-10 bg-[#F36B21] hover:bg-[#DF5915] text-white text-sm font-medium rounded-lg transition duration-200 mt-1">
                Create account
              </button>
            </form>

            <p className="text-center text-xs text-gray-500 mt-4">
              Already have an account?{" "}
              <Link
                to="/"
                className="text-[#F36B21] font-semibold hover:underline"
              >
                Sign in
              </Link>
            </p>

            <div className="mt-4 border-t border-gray-100 pt-3 text-center">
              <p className="text-[11px] text-gray-400">
                Secure access · Built for your business
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
