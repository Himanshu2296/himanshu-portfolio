import type { ComponentPropsWithoutRef } from "react";

function cn(...classes: Array<string | undefined | null | false>) {
    return classes.filter(Boolean).join(" ");
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
    variant?: "primary" | "secondary" | "ghost";
};

export default function Button({
    children,
    variant = "primary",
    className,
    type = "button",
    ...props
}: ButtonProps) {
    const variants = {
        primary: `
      bg-primary
      text-black
      hover:bg-cyan-300
      hover:shadow-[0_0_28px_rgba(0,229,255,0.3)]
    `,

        secondary: `
      border
      border-white/15
      bg-white/5
      text-white
      hover:border-primary/50
      hover:bg-primary/10
    `,

        ghost: `
      text-muted
      hover:text-primary
    `,
    };

    return (
        <button
            type={type}
            className={cn(
                `
          inline-flex
          items-center
          justify-center
          gap-2
          rounded-full
          px-7
          py-3.5
          text-sm
          font-semibold
          transition-all
          duration-300
          hover:-translate-y-1
          active:scale-95
          disabled:pointer-events-none
          disabled:opacity-50
        `,
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}