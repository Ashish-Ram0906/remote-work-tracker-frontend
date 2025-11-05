import LoginPage from "@/components/login";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description: "Login Page.",
};

export default function AuthenticationPage() {
  return (
    <LoginPage />
  );
}
