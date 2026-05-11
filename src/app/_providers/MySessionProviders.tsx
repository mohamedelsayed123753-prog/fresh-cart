
"use client"
import { SessionProvider } from "next-auth/react";
import React from "react";

export default function MySessionProviders({ children }) {
  return (
    <>
      <SessionProvider>{children}</SessionProvider>
    </>
  );
}
