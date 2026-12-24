"use client";

import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useState } from "react";
import { Input as ShadcnInput } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

interface InputProps extends React.ComponentProps<"input"> {}

export function Input({ type, className, ...props }: InputProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((visibility) => !visibility);
  };

  return (
    <div className={cn("relative flex w-full items-center justify-center", className)}>
      <ShadcnInput
        {...props}
        className={cn(
          "w-full",
          type === "number" &&
            "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
        )}
        type={type === "password" ? (isPasswordVisible ? "text" : "password") : type}
      />

      {type === "password" && (
        <Button
          className="absolute right-3 flex items-center justify-center p-0"
          onClick={togglePasswordVisibility}
          type="button"
          variant="ghost"
        >
          {isPasswordVisible ? <EyeOffIcon className="size-4.5" /> : <EyeIcon className="size-4.5" />}
        </Button>
      )}
    </div>
  );
}
