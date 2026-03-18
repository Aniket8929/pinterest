import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PinterestLogo } from "../components/icons.jsx";
import useAuth from "../hooks/useAuth.jsx";
import { login, register } from "../services/api.service.js";

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [loader, setLoader] = useState(false);
  const [error, setError] = useState("");
  const { setIsAuth } = useAuth();
  const usernameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();

  const navigate = useNavigate();

  const handleform = async (e) => {
    e.preventDefault();
    setLoader(true);
    setError("");
    try {
      const data = {
        username: usernameRef.current?.value,
        email: emailRef.current.value,
        password: passwordRef.current.value,
        confirmPassword: confirmPasswordRef.current?.value,
      };
      // Validation
      if (!isLogin) {
        if (data.password !== data.confirmPassword) {
          throw new Error("Passwords do not match");
        }
      }
      const res = isLogin
        ? await login({ email: data.email, password: data.password })
        : await register({
            username: data.username,
            email: data.email,
            password: data.password,
          });
      if (!res || res.error) {
        throw new Error(res?.message || "Something went wrong");
      }
      setIsAuth(true);
      navigate("/");
    } catch (err) {
      setError(err.message || "Authentication failed");
    } finally {
      setLoader(false);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa]">
      <Link to="/">
        <div className="w-8 h-8 absolute top-5 left-5">
          <PinterestLogo />
        </div>
      </Link>

      <div className="bg-white w-96 p-8 rounded-3xl shadow-xl">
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

        {/* Form */}
        <form onSubmit={handleform} className="flex flex-col gap-4">
          {!isLogin && (
            <input
              ref={usernameRef}
              required
              type="text"
              placeholder="Full Name"
              className="border p-3 rounded-lg outline-none focus:border-red-500"
            />
          )}

          <input
            ref={emailRef}
            required
            type="email"
            placeholder="Email"
            className="border p-3 rounded-lg outline-none focus:border-red-500"
          />

          <input
            ref={passwordRef}
            required
            type="password"
            placeholder="Password"
            className="border p-3 rounded-lg outline-none focus:border-red-500"
          />

          {!isLogin && (
            <input
              ref={confirmPasswordRef}
              required
              type="password"
              placeholder="Confirm Password"
              className="border p-3 rounded-lg outline-none focus:border-red-500"
            />
          )}

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loader}
            className="bg-red-600 text-white py-3 rounded-full font-semibold hover:bg-red-700 transition disabled:opacity-50"
          >
            {loader ? "Please wait..." : isLogin ? "Log in" : "Sign up"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <span
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
            className="text-red-600 ml-1 cursor-pointer font-medium"
          >
            {isLogin ? "Sign up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}
