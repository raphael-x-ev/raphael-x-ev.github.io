import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionHeading({ children, className }: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        "font-display text-5xl uppercase leading-[0.88] tracking-[-0.01em] text-cream sm:text-6xl",
        className
      )}
    >
      {children}
    </h2>
  );
}
