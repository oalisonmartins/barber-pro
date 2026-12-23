"use client";

import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useState } from "react";
import { Input as ShadcnInput } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

interface InputProps extends React.ComponentProps<"input"> {
  icon?: React.ReactNode;
}

export function Input({ icon, ...props }: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  function handleOnFocus() {
    setIsFocused(true);
  }

  function handleOnBlur() {
    setIsFocused(false);
  }

  function togglePasswordVisibility() {
    setIsPasswordVisible((value) => !value);
  }

  return (
    <div className="relative flex w-full items-center justify-center">
      {Boolean(icon) && (
        <label
          className={cn(
            "absolute left-3 flex size-4.5 items-center justify-center",
            isFocused && "text-primary",
          )}
          htmlFor={props.id}
        >
          {icon}
        </label>
      )}

      <ShadcnInput
        {...props}
        className={cn("h-10 w-full text-sm", icon && "pl-10", props.className)}
        onBlur={handleOnBlur}
        onFocus={handleOnFocus}
        type={
          props.type === "password"
            ? isPasswordVisible
              ? "text"
              : "password"
            : props.type
        }
      />

      {props.type === "password" && (
        <Button
          className="absolute right-3 flex items-center justify-center p-0"
          onClick={togglePasswordVisibility}
          type="button"
          variant="ghost"
        >
          {isPasswordVisible ? (
            <EyeOffIcon className="size-4.5" />
          ) : (
            <EyeIcon className="size-4.5" />
          )}
        </Button>
      )}
    </div>
  );
}
