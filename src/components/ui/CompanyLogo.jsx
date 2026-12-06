import React from "react";

/**
 * Crisp custom vector brand marks for each company so logos render sharply
 * in both Dark and Light modes with zero external network failures.
 */
export default function CompanyLogo({ id, className = "h-12 w-12" }) {
  switch (id) {
    case "smartdata":
      return (
        <div
          className={`${className} relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-2.5 text-white shadow-lg shadow-emerald-500/25`}
        >
          <svg viewBox="0 0 32 32" fill="none" className="h-full w-full">
            <rect
              x="3"
              y="3"
              width="26"
              height="26"
              rx="7"
              stroke="currentColor"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
            <path
              d="M7 17h4l2.5-6 4 11 2.5-5H25"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="24" cy="9" r="2.2" fill="currentColor" />
          </svg>
        </div>
      );

    case "pearl":
      return (
        <div
          className={`${className} relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500 p-2.5 text-white shadow-lg shadow-indigo-500/25`}
        >
          <svg viewBox="0 0 32 32" fill="none" className="h-full w-full">
            <circle
              cx="16"
              cy="16"
              r="11"
              stroke="currentColor"
              strokeOpacity="0.4"
              strokeWidth="1.5"
              strokeDasharray="3 2.5"
            />
            <circle cx="16" cy="16" r="6.5" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2" />
            <circle cx="14" cy="14" r="2" fill="currentColor" />
          </svg>
        </div>
      );

    case "codementees":
      return (
        <div
          className={`${className} relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 p-2.5 text-white shadow-lg shadow-sky-500/25`}
        >
          <svg viewBox="0 0 32 32" fill="none" className="h-full w-full">
            <path
              d="M11 10L5.5 16 11 22"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 10l5.5 6-5.5 6"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18 8l-4 16"
              stroke="currentColor"
              strokeOpacity="0.85"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case "quitepaper":
      return (
        <div
          className={`${className} relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 p-2.5 text-white shadow-lg shadow-amber-500/25`}
        >
          <svg viewBox="0 0 32 32" fill="none" className="h-full w-full">
            <rect
              x="6"
              y="5"
              width="16"
              height="20"
              rx="3"
              stroke="currentColor"
              strokeWidth="2.1"
            />
            <path
              d="M10 11h8M10 15.5h8M10 20h5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="23.5" cy="23.5" r="4.5" fill="currentColor" />
          </svg>
        </div>
      );

    case "canvas":
    default:
      return (
        <div
          className={`${className} relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 via-pink-500 to-violet-500 p-2.5 text-white shadow-lg shadow-rose-500/25`}
        >
          <svg viewBox="0 0 32 32" fill="none" className="h-full w-full">
            <rect
              x="5"
              y="6"
              width="22"
              height="16"
              rx="3.5"
              stroke="currentColor"
              strokeWidth="2.1"
            />
            <path
              d="M11 26h10M16 22v4"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M10.5 17l3.5-4.5 3 3.5 2.5-3 2 4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
  }
}

