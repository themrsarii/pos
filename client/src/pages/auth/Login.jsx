
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const inputClass =
    "w-full h-11 px-4 rounded-lg border border-gray-200 outline-none text-sm transition focus:border-[#F36B21] focus:ring-2 focus:ring-orange-100 placeholder:text-gray-400";

  const labelClass =
    "block text-sm font-medium text-gray-700 mb-1.5";


  const [formFields,setFormFields] = useState({
    m_mail:'',password:''
  });

  const { m_mail,password } = formFields;

   const navigate = useNavigate();
  const handleChange = (e) => {
    setFormFields({
      ...formFields,
      [e.target.name]: e.target.value,
    });
  };

   const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5174/api/user/login-user",
        {
          m_mail,password
        },
      );

      localStorage.setItem("user", JSON.stringify(response.data));
      navigate("/home");
      console.log(response.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed!");
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] flex items-center justify-center p-3 md:p-5">
      <div className="w-full max-w-5xl min-h-[560px] bg-white rounded-2xl overflow-hidden grid md:grid-cols-2 shadow-sm border border-gray-100">

        {/* Branding Panel */}
        <div className="hidden md:flex flex-col justify-between bg-[#F36B21] p-9 lg:p-10 text-white relative overflow-hidden">

          <div className="relative z-10">
            <h1 className="text-2xl font-bold tracking-tight">
              Retail<span className="font-light">spoint</span>
            </h1>
            <p className="text-orange-100 text-xs mt-1">
              Point of Sale System
            </p>
          </div>

          <div className="relative z-10 max-w-sm">
            <span className="text-xs font-medium text-orange-100">
              WELCOME BACK
            </span>

            <h2 className="text-4xl font-semibold leading-tight mt-4 tracking-tight">
              Everything your business needs.
            </h2>

            <p className="text-orange-100 mt-4 leading-6 text-sm">
              Manage sales, track inventory, and keep your business
              running smoothly from one place.
            </p>
          </div>

          <div className="absolute -right-24 top-32 w-80 h-80 border border-white/20 rounded-full" />
          <div className="absolute -right-12 top-44 w-56 h-56 border border-white/20 rounded-full" />
          <div className="absolute -left-24 -bottom-32 w-96 h-96 bg-white/10 rounded-full" />

          <p className="relative z-10 text-xs text-orange-100">
            © 2026 Retailspoint. All rights reserved.
          </p>
        </div>

        {/* Login Form */}
        <div className="flex items-center justify-center p-6 sm:p-10 lg:p-12">
          <div className="w-full max-w-sm">

            <div className="md:hidden mb-8">
              <h1 className="text-2xl font-bold text-gray-900">
                Retail<span className="text-[#F36B21]">spoint</span>
              </h1>
            </div>

            <div className="mb-7">
              <p className="text-xs font-semibold text-[#F36B21] mb-2">
                WELCOME BACK
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">
                Sign in to your account
              </h2>

              <p className="text-gray-500 mt-2 text-sm">
                Enter your details to access your workspace.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">

              {/* Email or Phone */}
              <div>
                <label className={labelClass}>
                  Email or Phone Number
                </label>

                <input
                value={m_mail}
                onChange={handleChange}
                  type="text"
                  name="m_mail"
                  placeholder="Enter email or phone number"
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
                  placeholder="Enter your password"
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 bg-[#F36B21] hover:bg-[#DF5915] text-white text-sm font-medium rounded-lg transition duration-200"
              >
                Sign in
              </button>

            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-[#F36B21] font-semibold hover:underline"
              >
                Create account
              </Link>
            </p>

            <div className="mt-8 border-t border-gray-100 pt-5 text-center">
              <p className="text-xs text-gray-400">
                Secure access · Built for your business
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
