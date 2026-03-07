import React from "react";
import { ClerkProvider } from "@clerk/nextjs";

type Props = {
  children: React.ReactNode;
};

const AuthProvider = ({ children }: Props) => {
  return <ClerkProvider>{children}</ClerkProvider>;
};

export default AuthProvider;
