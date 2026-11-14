import React from "react";
import { Link } from "react-router-dom";

export const HealNovaIcon = ({ size = "md", className = "" }) => {
  const sizeMap = {
    xs: "w-6 h-6",
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
    xl: "w-16 h-16",
  };

  const containerClass = sizeMap[size] || sizeMap.md;

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${containerClass} ${className}`}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm transition-transform duration-300 hover:scale-105"
      >
        <defs>
          <linearGradient id="hnGradPrimary" x1="2" y1="2" x2="46" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="55%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
          <linearGradient id="hnPulseLine" x1="8" y1="24" x2="40" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
          <filter id="hnShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#1E40AF" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Squircle base */}
        <rect
          x="3"
          y="3"
          width="42"
          height="42"
          rx="12"
          fill="url(#hnGradPrimary)"
          filter="url(#hnShadow)"
        />

        {/* Subtle inner cross backing */}
        <rect x="21" y="10" width="6" height="28" rx="3" fill="#FFFFFF" fillOpacity="0.22" />
        <rect x="10" y="21" width="28" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.22" />

        {/* Active Heartbeat ECG Line */}
        <path
          d="M9 24H16L19.5 15L24 33L28.5 19L31.5 24H39"
          stroke="url(#hnPulseLine)"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Nova Spark dot */}
        <circle cx="28.5" cy="19" r="1.5" fill="#FFFFFF" className="animate-pulse" />
      </svg>
    </div>
  );
};

const HealNovaLogo = ({
  size = "md",
  showText = true,
  showSubtitle = false,
  to = "/",
  inverted = false,
  className = "",
}) => {
  const textSizeMap = {
    xs: "text-base",
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
    xl: "text-3xl",
  };

  const content = (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <HealNovaIcon size={size} />

      {showText && (
        <div className="flex flex-col leading-none">
          <div className={`font-extrabold tracking-tight font-sans ${textSizeMap[size] || "text-xl"}`}>
            <span className={inverted ? "text-white" : "text-slate-900 dark:text-white"}>
              Heal
            </span>
            <span className="text-primary-600 dark:text-primary-400">Nova</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary-600 dark:text-primary-400 ml-0.5 align-baseline"></span>
          </div>
          {showSubtitle && (
            <span
              className={`text-[9px] font-semibold uppercase tracking-widest mt-0.5 ${
                inverted ? "text-blue-200" : "text-slate-500 dark:text-slate-400"
              }`}
            >
              Healthcare SaaS
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg">
        {content}
      </Link>
    );
  }

  return content;
};

export default HealNovaLogo;
