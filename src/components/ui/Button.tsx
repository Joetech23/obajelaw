"use client";

import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "md" | "lg";
  loading?: boolean;
}

export default function Button({
  variant = "primary",
  size = "lg",
  loading = false,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-bold rounded-xl transition-all focus:outline-none focus:ring-4 disabled:opacity-60 disabled:cursor-not-allowed";

  const sizes = {
    md: "px-6 py-3 text-lg min-h-[48px]",
    lg: "px-8 py-4 text-xl min-h-[56px]",
  };

  const variants = {
    primary:
      "bg-gold text-navy shadow-md hover:bg-gold-light focus:ring-gold/40",
    secondary:
      "bg-navy text-white shadow-md hover:bg-navy-lighter focus:ring-navy/40",
    danger: "bg-red-600 text-white shadow-md hover:bg-red-700 focus:ring-red-300",
    ghost:
      "bg-transparent text-navy border-2 border-navy hover:bg-navy/5 focus:ring-navy/20",
  };

  return (
    <button
      disabled={disabled || loading}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg
            className="animate-spin h-5 w-5"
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
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8z"
            />
          </svg>
          {children}
        </span>
      ) : (
        children
      )}
    </button>
  );
}
