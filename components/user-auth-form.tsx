"use client";

import * as React from "react";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";
import { FileQuestion, Loader, LogIn, } from "lucide-react";
import { Field, FieldGroup, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";

type UserAuthFormProps = React.HTMLAttributes<HTMLDivElement>;

export function UserAuthForm({ className, ...props }: UserAuthFormProps) {
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  return (
    <div className={cn("grid gap-4 sm:gap-6", className)} {...props}>
      {/*continue with */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-zinc-700" />
        </div>
      </div>
      <div className={cn("flex flex-col gap-6 text-white", className)} {...props}>
        <form>
          <FieldGroup>
            <Field>
              <FieldLabel className="text-gray-300" htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="me@example.com"
                required
                className="bg-gray-200 focus-visible:ring-[#D6FF00]"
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
              <Input id="password" type="password" required className="bg-gray-200 focus-visible:ring-[#D6FF00]" />
            </Field>
            <Field className="">
              <Button
                className="w-full h-8 sm:h-10 border border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800 hover:border-[#D6FF00] transition-all duration-200 text-sm sm:text-base"
                variant="ghost"
                type="button"
                disabled={isLoading}
                onClick={() => { }}
              >
                Login
                {isLoading ? (
                  <Loader className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <LogIn className="mr-2 h-4 w-4" />
                )}
              </Button>

              {/* <Button
                className="w-full h-8 sm:h-10 border border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800 hover:border-[#D6FF00] transition-all duration-200 text-sm sm:text-base"
                variant="ghost"
                type="button"
                disabled={isLoading}
              >
                Forgot Password
                {isLoading ? (
                  <Loader className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <FileQuestion className="mr-2 h-4 w-4" />
                )}
              </Button> */}
            </Field>
          </FieldGroup>
        </form>
      </div>


    </div>
  );
}
