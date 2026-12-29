import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10 2xl:max-w-[1480px]",
        className
      )}
    >
      {children}
    </div>
  );
}
