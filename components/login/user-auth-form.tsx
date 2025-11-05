"use client";

import * as React from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader, LogIn } from "lucide-react";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type UserAuthFormProps = React.HTMLAttributes<HTMLDivElement>;

export function UserAuthForm({ className, ...props }: UserAuthFormProps) {
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [email, setEmail] = React.useState<string>("");
  const [password, setPassword] = React.useState<string>("");
  const [error, setError] = React.useState<string>("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password");
      } else if (result?.ok) {
        router.push("/dashboard");
      } else {
        setError("Login failed - please try again");
      }
    } catch {
      setError("An error occurred during login");
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className={cn("grid gap-4 sm:gap-6", className)} {...props}>
      {/*continue with */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-zinc-700" />
        </div>
      </div>
      <div className={cn("flex flex-col gap-6 text-white", className)} {...props}>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            {error && (
              <div className="text-red-400 text-sm mb-4 p-3 bg-red-900/20 border border-red-800 rounded">
                {error}
              </div>
            )}
            <Field>
              <FieldLabel className="text-gray-300" htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="me@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className=" focus-visible:ring-[#D6FF00]"
              />
            </Field>
            <Field>
              <div className="flex items-center">
                <FieldLabel className="text-gray-300" htmlFor="password">Password</FieldLabel>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline text-gray-300"
                >
                  Forgot your password?
                </a>
              </div>
              <Input 
                id="password" 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="focus-visible:ring-[#D6FF00]" 
              />
            </Field>
            <Field className="">
              <Button
                className="w-full h-8 sm:h-10 border border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800 hover:border-[#D6FF00] transition-all duration-200 text-sm sm:text-base"
                variant="ghost"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <LogIn className="mr-2 h-4 w-4" />
                )}
                Login
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </div>


    </div>
  );
}
