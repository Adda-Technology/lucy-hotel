import type { HTMLAttributes } from "react";
import { cn } from "@/src/shared/lib/utils";

type WrapperProps = HTMLAttributes<HTMLDivElement>;

export default function Wrapper({ className, ...props }: WrapperProps) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-6", className)}
      {...props}
    />
  );
}
