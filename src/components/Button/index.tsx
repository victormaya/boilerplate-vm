"use client";

import React from "react";
import styles from "./styles.module.css";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "medium" | "large";
};

export const Button = ({
  children,
  variant = "primary",
  size = "medium",
  className,
  ...rest
}: ButtonProps) => {
  const combinedClassName = [
    styles.button,
    styles[variant],
    styles[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={combinedClassName} {...rest}>
      {children}
    </button>
  );
};
