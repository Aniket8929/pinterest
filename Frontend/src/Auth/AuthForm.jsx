import { useState } from "react";
import { Link } from "react-router-dom";
import { PinterestLogo } from "../components/icons.jsx";

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);

  const handleform = (e) => {
    e.preventDefault();
    const formdata = new FormData(e.target);    
    const data = Object.fromEntries(formdata.entries());
console.log(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa]">
      {/* Logo */}
      <Link to="/">
        <div className="w-8 h-8 absolute top-5 left-5">
          <PinterestLogo />
        </div>
      </Link>
      <div className="bg-white w-95 p-8 rounded-3xl shadow-xl">
        <h1 className="text-3xl font-bold text-center text-red-600 mb-6">
          Pinterest
        </h1>
        <div className="flex mb-6 bg-gray-100 rounded-full p-1">          
          <button
            type="button"
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 rounded-full text-sm font-semibold ${
              isLogin ? "bg-white shadow" : "text-gray-500"
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 rounded-full text-sm font-semibold ${
              !isLogin ? "bg-white shadow" : "text-gray-500"
            }`}
          >
            Sign Up
          </button>

        </div>

        <form onSubmit={handleform} className="flex flex-col gap-4">
          {!isLogin && (
            <input
              required
              type="text"
              name="name"
              placeholder="Full Name"
              className="border p-3 rounded-lg outline-none focus:border-red-500"
            />
          )}
          <input
            required
            type="email"
            name="email"
            placeholder="Email"
            className="border p-3 rounded-lg outline-none focus:border-red-500"
          />
          <input
            required
            type="password"
            name="password"
            placeholder="Password"
            className="border p-3 rounded-lg outline-none focus:border-red-500"
          />
          {!isLogin && (
            <input
              required
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              className="border p-3 rounded-lg outline-none focus:border-red-500"
            />
          )}
          <button
            type="submit"
            className="bg-red-600 text-white py-3 rounded-full font-semibold hover:bg-red-700 transition"
          >
            {isLogin ? "Log in" : "Sign up"}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-red-600 ml-1 cursor-pointer font-medium"
          >
            {isLogin ? "Sign up" : "Login"}
          </span>

        </p>
      </div>
    </div>
  );
}