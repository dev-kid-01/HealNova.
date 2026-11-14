import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  IoArrowForward,
  IoCalendarOutline,
  IoCallOutline,
  IoCheckmarkCircle,
  IoEyeOffOutline,
  IoEyeOutline,
  IoLockClosedOutline,
  IoMailOutline,
  IoMedkitOutline,
  IoPersonOutline,
  IoShieldCheckmarkOutline,
  IoSparkles,
} from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import HealNovaLogo from "../../components/common/HealNovaLogo";
import { useAuth } from "../../context/AuthContext";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState("patient");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "+1",
      dateOfBirth: "1995-01-01",
      gender: "male",
      password: "",
      confirmPassword: "",
      specialization: "General Practice",
      licenseNumber: "",
      experience: 5,
      terms: true,
    },
  });

  const passwordValue = watch("password") || "";

  // Password strength calculation
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, text: "", color: "bg-slate-200" };
    let score = 0;
    if (pwd.length >= 6) score += 1;
    if (pwd.length >= 8) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    if (score <= 2) {
      return { score: 1, text: "Weak", color: "bg-rose-500" };
    } else if (score <= 3) {
      return { score: 2, text: "Medium", color: "bg-amber-500" };
    } else {
      return { score: 3, text: "Strong", color: "bg-emerald-500" };
    }
  };

  const passwordStrength = getPasswordStrength(passwordValue);

  const onSubmit = async (data) => {
    setFormError("");
    if (data.password !== data.confirmPassword) {
      setFormError("Passwords do not match");
      return;
    }

    if (!data.terms) {
      setFormError("Please agree to the HealNova Terms of Service and Privacy Policy");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        dateOfBirth: data.dateOfBirth,
        gender: data.gender,
        role: selectedRole,
        password: data.password,
      };

      if (selectedRole === "doctor") {
        payload.specialization = [data.specialization || "General Medicine"];
        payload.licenseNumber = data.licenseNumber || "MED-" + Math.floor(100000 + Math.random() * 900000);
        payload.experience = Number(data.experience) || 3;
        payload.consultationFee = 60;
      }

      await registerUser(payload);
      toast.success("Account created successfully! You can now sign in.");
      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);
      if (error.response?.data?.message) {
        setFormError(error.response.data.message);
      } else if (error.response?.data?.errors?.length > 0) {
        setFormError(error.response.data.errors.map((e) => e.msg).join(", "));
      } else {
        setFormError("Registration could not be completed. Please check your information.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 font-sans">
      {/* ========================================================= */}
      {/* LEFT COLUMN: BRANDING & ROLE HIGHLIGHTS */}
      {/* ========================================================= */}
      <div className="hidden lg:flex lg:w-5/12 relative bg-gradient-to-br from-slate-900 via-primary-950 to-slate-900 text-white p-12 flex-col justify-between overflow-hidden">
        {/* Ambient background light */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-sky-500/15 blur-[100px] rounded-full pointer-events-none"></div>

        {/* Brand header */}
        <div className="relative z-10">
          <HealNovaLogo size="lg" inverted={true} showSubtitle={true} to="/" />
        </div>

        {/* Informative list */}
        <div className="relative z-10 max-w-sm space-y-6 my-auto py-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold">
            <IoSparkles className="w-4 h-4 text-primary-400" />
            <span>Join 10,000+ Verified Members</span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight leading-tight">
            Transform Your Healthcare Experience
          </h2>

          <p className="text-slate-300 text-sm leading-relaxed">
            Create an encrypted HealNova profile to schedule appointments,
            connect with top medical specialists, and store your health history
            in one secure digital hub.
          </p>

          <div className="space-y-3.5 pt-2 text-xs text-slate-300">
            <div className="flex items-center gap-3">
              <IoCheckmarkCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Instant virtual & clinical appointment scheduling</span>
            </div>
            <div className="flex items-center gap-3">
              <IoCheckmarkCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Verified doctors with license credentials</span>
            </div>
            <div className="flex items-center gap-3">
              <IoCheckmarkCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Tamper-proof digital prescriptions and lab tests</span>
            </div>
            <div className="flex items-center gap-3">
              <IoCheckmarkCircle className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>256-bit encryption compliant with HIPAA standards</span>
            </div>
          </div>
        </div>

        {/* Security footer */}
        <div className="relative z-10 pt-6 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <IoShieldCheckmarkOutline className="w-4 h-4 text-emerald-400" />
            <span>End-to-End Encryption</span>
          </div>
          <div className="flex items-center gap-2">
            <IoLockClosedOutline className="w-4 h-4 text-blue-400" />
            <span>HIPAA-Ready Architecture</span>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* RIGHT COLUMN: REGISTRATION FORM */}
      {/* ========================================================= */}
      <div className="w-full lg:w-7/12 flex items-center justify-center p-6 sm:p-10 lg:p-12 overflow-y-auto">
        <div className="w-full max-w-xl space-y-7">
          {/* Mobile Header Logo */}
          <div className="lg:hidden flex justify-center mb-4">
            <HealNovaLogo size="md" showSubtitle={true} to="/" />
          </div>

          <div className="space-y-1 text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Create Your HealNova Account
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Get started with smarter healthcare in less than two minutes.
            </p>
          </div>

          {/* Form Error Banner */}
          {formError && (
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs sm:text-sm font-medium">
              {formError}
            </div>
          )}

          {/* Interactive Role Selector: Patient or Doctor */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2.5">
              Select Your Role
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSelectedRole("patient")}
                className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all text-left ${
                  selectedRole === "patient"
                    ? "bg-primary-50 dark:bg-primary-950/60 border-primary-500 ring-2 ring-primary-500/20 text-primary-900 dark:text-primary-100"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    selectedRole === "patient"
                      ? "bg-primary-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                  }`}
                >
                  <IoPersonOutline className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold">Patient</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Seek care & consult
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole("doctor")}
                className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all text-left ${
                  selectedRole === "doctor"
                    ? "bg-primary-50 dark:bg-primary-950/60 border-primary-500 ring-2 ring-primary-500/20 text-primary-900 dark:text-primary-100"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    selectedRole === "doctor"
                      ? "bg-primary-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                  }`}
                >
                  <IoMedkitOutline className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold">Healthcare Provider</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Doctor / Specialist
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Name Fields: First Name & Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  First Name *
                </label>
                <input
                  type="text"
                  placeholder="John"
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 ${
                    errors.firstName
                      ? "border-rose-400 focus:ring-rose-400"
                      : "border-slate-300 dark:border-slate-700 focus:ring-primary-500"
                  }`}
                  {...register("firstName", {
                    required: "First name is required",
                    minLength: {
                      value: 2,
                      message: "First name must be at least 2 characters",
                    },
                  })}
                />
                {errors.firstName && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Last Name *
                </label>
                <input
                  type="text"
                  placeholder="Doe"
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 ${
                    errors.lastName
                      ? "border-rose-400 focus:ring-rose-400"
                      : "border-slate-300 dark:border-slate-700 focus:ring-primary-500"
                  }`}
                  {...register("lastName", {
                    required: "Last name is required",
                    minLength: {
                      value: 2,
                      message: "Last name must be at least 2 characters",
                    },
                  })}
                />
                {errors.lastName && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Email Address *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <IoMailOutline className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    className={`w-full pl-9 pr-3 py-2.5 rounded-xl border bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-rose-400 focus:ring-rose-400"
                        : "border-slate-300 dark:border-slate-700 focus:ring-primary-500"
                    }`}
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Phone Number *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <IoCallOutline className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    placeholder="+12345678901"
                    className={`w-full pl-9 pr-3 py-2.5 rounded-xl border bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? "border-rose-400 focus:ring-rose-400"
                        : "border-slate-300 dark:border-slate-700 focus:ring-primary-500"
                    }`}
                    {...register("phone", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^[\+]?[1-9][\d]{0,15}$/,
                        message: "Please enter a valid phone number (e.g. +12345678901)",
                      },
                    })}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>

            {/* Date of Birth & Gender */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Date of Birth *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <IoCalendarOutline className="w-4 h-4" />
                  </div>
                  <input
                    type="date"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    {...register("dateOfBirth", {
                      required: "Date of birth is required",
                    })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Gender *
                </label>
                <select
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  {...register("gender")}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            {/* Doctor-Specific Details (if doctor role chosen) */}
            {selectedRole === "doctor" && (
              <div className="p-4 bg-blue-50/70 dark:bg-slate-900/90 rounded-2xl border border-blue-100 dark:border-slate-800 space-y-3">
                <span className="text-xs font-bold text-primary-700 dark:text-primary-400 uppercase tracking-wider block">
                  Medical Credentials
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Specialization
                    </label>
                    <select
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      {...register("specialization")}
                    >
                      <option value="Cardiology">Cardiology</option>
                      <option value="Internal Medicine">Internal Medicine</option>
                      <option value="Pediatrics">Pediatrics</option>
                      <option value="Dermatology">Dermatology</option>
                      <option value="Psychiatry">Psychiatry</option>
                      <option value="General Practice">General Practice</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Medical License #
                    </label>
                    <input
                      type="text"
                      placeholder="MD-49281"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      {...register("licenseNumber")}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Years Experience
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="60"
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                      {...register("experience")}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Password & Confirm Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Password *
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Min. 6 characters"
                    className={`w-full px-3.5 pr-10 py-2.5 rounded-xl border bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 ${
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
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400"
                  >
                    {showPassword ? (
                      <IoEyeOffOutline className="w-4 h-4" />
                    ) : (
                      <IoEyeOutline className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-rose-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                  Confirm Password *
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Repeat password"
                    className="w-full px-3.5 pr-10 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    {...register("confirmPassword", {
                      required: "Please confirm your password",
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400"
                  >
                    {showConfirmPassword ? (
                      <IoEyeOffOutline className="w-4 h-4" />
                    ) : (
                      <IoEyeOutline className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Password strength bar */}
            {passwordValue && (
              <div className="space-y-1 pt-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Password Strength:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {passwordStrength.text}
                  </span>
                </div>
                <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden flex gap-1">
                  <div
                    className={`h-full flex-1 rounded-full ${
                      passwordStrength.score >= 1 ? passwordStrength.color : "bg-transparent"
                    }`}
                  ></div>
                  <div
                    className={`h-full flex-1 rounded-full ${
                      passwordStrength.score >= 2 ? passwordStrength.color : "bg-transparent"
                    }`}
                  ></div>
                  <div
                    className={`h-full flex-1 rounded-full ${
                      passwordStrength.score >= 3 ? passwordStrength.color : "bg-transparent"
                    }`}
                  ></div>
                </div>
              </div>
            )}

            {/* Terms Checkbox */}
            <div className="flex items-start pt-2">
              <input
                id="terms"
                type="checkbox"
                className="h-4 w-4 mt-0.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                {...register("terms", { required: true })}
              />
              <label
                htmlFor="terms"
                className="ml-2.5 text-xs text-slate-600 dark:text-slate-400 leading-normal"
              >
                I agree to the{" "}
                <a href="#terms" className="text-primary-600 dark:text-primary-400 hover:underline font-semibold">
                  Terms of Service
                </a>{" "}
                and acknowledge the{" "}
                <a href="#privacy" className="text-primary-600 dark:text-primary-400 hover:underline font-semibold">
                  Privacy Policy
                </a>
                .
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-2 py-3.5 px-4 rounded-xl font-semibold text-sm text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-60 shadow-md shadow-primary-500/25 transition-all flex items-center justify-center gap-2"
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
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Complete Registration</span>
                  <IoArrowForward className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Link to Login */}
          <div className="text-center pt-2">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-primary-600 dark:text-primary-400 hover:underline"
              >
                Sign In here
              </Link>
            </p>
          </div>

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
    </div>
  );
};

export default RegisterPage;
