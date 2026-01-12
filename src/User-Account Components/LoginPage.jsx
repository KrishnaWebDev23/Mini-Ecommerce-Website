import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { ToastContext } from '../ToastContext'
import { useContext } from 'react'

export default function LoginPage({ showPage, setShowPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { showToast } = useContext(ToastContext)

  const isLoginFormValid = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // if both empty
    if (!email.trim() && !password.trim()) {
      showToast("Please enter your email and password", "warning")
      return false;
    }
    // email validation
    if (!email.trim()) {
      showToast("Please enter your email", "error");
      return false;
    } else if (!emailRegex.test(email)) {
      showToast("Please enter a valid email address", "error");
      return false;
    }

    // password validation
    if (!password.trim()) {
      showToast("Please enter your password", "error");
      return false;
    } else if (password.length < 8) {
      showToast("Password must be at least 8 characters long", "error");
      return false;
    }
    setEmail("")
    setPassword("")
    showToast("Congratulation! You Logged in", "success")
  }

  return (
    <div className="p-6 md:p-12 bg-slate-50 flex items-center justify-center lg:col-span-1">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-semibold tracking-tight">Login</h2>
          <p className="text-sm text-slate-500">Enter your credentials to access your account</p>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-slate-800 ">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full rounded-md mt-1 border border-gray-500 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-slate-800 ">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="•••••••••••••••"
                className="w-full rounded-md mt-1 border border-gray-500 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 top-1 flex items-center text-slate-600 text-sm cursor-pointer"
              >
                {showPassword ? <FontAwesomeIcon icon={faEyeSlash} /> : <FontAwesomeIcon icon={faEye} />}
              </button>
            </div>
          </div>

          <div className="flex flex-row items-center justify-between text-sm gap-2">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded border-slate-300 dark:border-slate-700" />
              <span className="text-slate-800">Remember me</span>
            </label>
            <button type="button" className="text-indigo-900 hover:underline">
              Forgot password?
            </button>
          </div>

          <button
            onClick={isLoginFormValid}
            type="submit"
            className="w-full rounded-2xl py-3 text-sm font-medium shadow-sm bg-indigo-600 text-white hover:bg-indigo-500 transition cursor-pointer">
            Continue
          </button>

          <div className="relative text-center text-xs">
            <span className="text-slate-900 text-md">or</span>
          </div>

          <button
            type="button"
            className="w-full rounded-2xl py-3 text-sm font-medium border border-slate-300 dark:border-slate-700 flex items-center justify-center gap-2 cursor-pointer">
            <span>Continue with Google</span>
          </button>
        </form>

        <p className="text-xs text-center text-slate-500">
          Don't have an account? <button onClick={() => setShowPage(!showPage)} className="text-indigo-600 hover:underline cursor-pointer">Create one</button>
        </p>
      </div>
    </div>
  );
}