"use client";

import React, { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import StoreProvider, { useAppSelector } from "./redux";
import AuthProvider from "./authProvider";
import { usePathname } from "next/navigation";
import { SignOutButton, useAuth } from "@clerk/nextjs";
import { useGetAuthUserQuery } from "@/state/api";
import LoadingSpinner from "@/components/Loading";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const { isLoaded, isSignedIn } = useAuth();
  const { data: currentUser, isLoading } = useGetAuthUserQuery(undefined, {
    skip: !isLoaded || !isSignedIn,
  });

  const pathname = usePathname();
  const isSidebarCollapsed = useAppSelector(
    (state) => state.global.isSidebarCollapsed,
  );

  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  if (pathname.startsWith("/sign-in"))
    return (
      <div className="flex h-full w-full items-center justify-center">
        {children}
      </div>
    );

  if (!isLoaded) return null;
  if (isLoading) return <LoadingSpinner />;
  if (!currentUser)
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <p className="text-xl font-semibold">
            Something went wrong, please try again.
          </p>
          <SignOutButton>
            <button className="hidden w-fit cursor-pointer rounded bg-blue-400 px-4 py-2 text-lg font-bold text-white hover:bg-blue-500 md:block">
              Login again.
            </button>
          </SignOutButton>
        </div>
      </div>
    );

  return (
    <div className="flex min-h-screen min-w-screen bg-gray-50 text-gray-900">
      <Sidebar />
      <main
        className={`dark:bg-dark-bg flex w-full flex-col bg-gray-50 ${isSidebarCollapsed ? "" : "md:pl-64"}`}
      >
        <Navbar />
        {children}
      </main>
    </div>
  );
};

const DashboardWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <StoreProvider>
      <AuthProvider>
        <DashboardLayout>{children}</DashboardLayout>
      </AuthProvider>
    </StoreProvider>
  );
};

export default DashboardWrapper;
