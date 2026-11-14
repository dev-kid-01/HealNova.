import React from "react";
import { IoArrowBack, IoHomeOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import HealNovaLogo from "../components/common/HealNovaLogo";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
      <div className="mb-8">
        <HealNovaLogo size="lg" showSubtitle={true} to="/" />
      </div>

      <div className="text-center max-w-md w-full bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <div>
          <h1 className="text-8xl font-black text-primary-600 dark:text-primary-400">
            404
          </h1>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            Page Not Found
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-3 leading-relaxed">
            The page you are looking for does not exist or may have been relocated.
            Let’s get you back to the HealNova platform safely.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <IoHomeOutline className="w-4 h-4" />
            <span>Go to Home</span>
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 shadow-sm transition-colors"
          >
            <IoArrowBack className="w-4 h-4" />
            <span>Sign In</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
