import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  IoArrowForward,
  IoCheckmarkCircle,
  IoEyeOffOutline,
  IoEyeOutline,
  IoHeartOutline,
  IoLockClosedOutline,
  IoMailOutline,
  IoShieldCheckmarkOutline,
  IoSparkles,
  IoStar,
} from "react-icons/io5";
import { Link, useLocation, useNavigate } from "react-router-dom";
import HealNovaLogo from "../../components/common/HealNovaLogo";
import { useAuth } from "../../context/AuthContext";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSubmitting, setForgotSubmitting] = useState(false);

  const { login, isAuthenticated, user, getDashboardPath } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      const redirectPath =
        location.state?.from?.pathname || getDashboardPath(user.role);
      navigate(redirectPath, { replace: true });
    }
  }, [isAuthenticated, user, navigate, location, getDashboardPath]);

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await login({
        email: data.email.trim(),
        password: data.password,
      });
      // Navigation is handled inside AuthContext or above useEffect
    } catch (error) {
      // toast error is already thrown or handled in AuthContext
    } finally {
      setSubmitting(false);
    }
  };

  // Quick Demo Account auto-fill helper
  const handleQuickFill = (role) => {
    if (role === "patient") {
      setValue("email", "patient@healnova.com");
      setValue("password", "Patient@123456");
      toast.success("Loaded Patient Demo credentials");
    } else if (role === "doctor") {
      setValue("email", "doctor@healnova.com");
      setValue("password", "Doctor@123456");
      toast.success("Loaded Doctor Demo credentials");
    } else if (role === "admin") {
      setValue("email", "admin@healnova.com");
      setValue("password", "Admin@123456");
      toast.success("Loaded Admin Demo credentials");
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (!forgotEmail) {
      toast.error("Please enter your registered email address.");
      return;
    }
    setForgotSubmitting(true);
    setTimeout(() => {
      setForgotSubmitting(false);
      setShowForgotModal(false);
      toast.success(
        "If an account exists with this email, a password reset link has been dispatched."
      );
      setForgotEmail("");
    }, 800);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 font-sans">
      {/* ========================================================= */}
      {/* LEFT COLUMN: BRANDING & HEALTHCARE HIGHLIGHTS */}
      {/* ========================================================= */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-slate-900 via-primary-950 to-slate-900 text-white p-12 flex-col justify-between overflow-hidden">
        {/* Abstract background ambient light */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600/20 blur-[130px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-sky-500/15 blur-[100px] rounded-full pointer-events-none"></div>

        {/* Brand header */}
        <div className="relative z-10">
          <HealNovaLogo size="lg" inverted={true} showSubtitle={true} to="/" />
        </div>

        {/* Center narrative & preview */}
        <div className="relative z-10 max-w-lg space-y-6 my-auto py-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold">
            <IoSparkles className="w-4 h-4 text-primary-400" />
            <span>Digital Health Infrastructure</span>
          </div>

          <h2 className="text-3xl xl:text-4xl font-extrabold tracking-tight leading-tight">
            Smarter Consultations. Unified Records. Better Outcomes.
          </h2>

          <p className="text-slate-300 text-base leading-relaxed">
            HealNova connects patients and healthcare practitioners into a
            secure, continuous digital care journey with 24/7 access to vitals,
            prescriptions, and consultations.
          </p>

          {/* Testimonial / Social proof snippet */}
          <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 space-y-3">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <IoStar key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-sm text-slate-200 italic leading-snug">
              “HealNova has completely transformed how our clinic interacts with
              patients. Scheduling, prescriptions, and health records are now
              frictionless.”
            </p>
            <div className="flex items-center gap-3 pt-1">
              <div className="w-9 h-9 rounded-full bg-primary-500 flex items-center justify-center font-bold text-xs">
                SM
              </div>
              <div>
                <div className="text-xs font-bold text-white">
                  Dr. Sarah Mitchell, MD
                </div>
                <div className="text-[11px] text-blue-200">
                  Chief of Cardiology, St. Jude Center
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom security strip */}
        <div className="relative z-10 pt-6 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <IoShieldCheckmarkOutline className="w-4 h-4 text-emerald-400" />
            <span>256-bit TLS Encryption</span>
          </div>
          <div className="flex items-center gap-2">
            <IoLockClosedOutline className="w-4 h-4 text-blue-400" />
            <span>HIPAA-Aligned Platform</span>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* RIGHT COLUMN: LOGIN FORM */}
      {/* ========================================================= */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 lg:p-12 relative">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Header Logo */}
          <div className="lg:hidden flex justify-center mb-6">
            <HealNovaLogo size="md" showSubtitle={true} to="/" />
          </div>

          {/* Form Header */}
          <div className="space-y-2 text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Sign In to HealNova
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Enter your credentials to access your secure healthcare dashboard.
            </p>
          </div>

          {/* Quick Demo Credentials Panel */}
          <div className="bg-blue-50/80 dark:bg-slate-900/90 border border-blue-100 dark:border-slate-800 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-primary-700 dark:text-primary-400 flex items-center gap-1.5">
                <IoSparkles className="w-3.5 h-3.5" />
                <span>Quick Demo Accounts:</span>
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400">
                1-Click Autofill
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickFill("patient")}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors shadow-2xs"
              >
                Patient
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill("doctor")}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors shadow-2xs"
              >
                Doctor
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill("admin")}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors shadow-2xs"
              >
                Admin
              </button>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <IoMailOutline className="w-5 h-5" />
                </div>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 ${
                    errors.email
                      ? "border-rose-400 focus:ring-rose-400"
                      : "border-slate-300 dark:border-slate-700 focus:ring-primary-500"
                  }`}
                  {...register("email", {
                    required: "Email address is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Please enter a valid email address",
                    },
                  })}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-rose-500 font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <IoLockClosedOutline className="w-5 h-5" />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className={`w-full pl-11 pr-11 py-3 rounded-xl border bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 ${
                    errors.password
                      ? "border-rose-400 focus:ring-rose-400"
                      : "border-slate-300 dark:border-slate-700 focus:ring-primary-500"
                  }`}
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <IoEyeOffOutline className="w-5 h-5" />
                  ) : (
                    <IoEyeOutline className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-rose-500 font-medium">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center">
              <input
                id="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              />
              <label
                htmlFor="remember-me"
                className="ml-2.5 block text-xs font-medium text-slate-600 dark:text-slate-400 select-none"
              >
                Remember this device for 30 days
              </label>
            </div>

            {/* Sign In Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-4 rounded-xl font-semibold text-sm text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-60 shadow-md shadow-primary-500/25 transition-all flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <IoArrowForward className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer Link to Register */}
          <div className="text-center pt-2">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Don’t have a HealNova account?{" "}
              <Link
                to="/register"
                className="font-semibold text-primary-600 dark:text-primary-400 hover:underline"
              >
                Register here
              </Link>
            </p>
          </div>

          {/* Quick link back to home */}
          <div className="text-center">
            <Link
              to="/"
              className="text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            >
              ← Back to Homepage
            </Link>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl animate-fade-in space-y-5">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Reset Your Password
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Enter your registered HealNova email address. We will send you
                instructions to reset your password.
              </p>
            </div>

            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={forgotSubmitting}
                  className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-60"
                >
                  {forgotSubmitting ? "Sending..." : "Send Reset Link"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
