import { ReactNode } from "react";

interface LayoutContainerProps {
  children: ReactNode;
}

export function LayoutContainer({ children }: LayoutContainerProps) {
  return (
    <div className="w-full bg-white text-foreground">
      {children}
    </div>
  );
}
