import Link from "next/link";

type Variant = "dark" | "outline";
type Size = "xs" | "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition duration-200";

const variants: Record<Variant, string> = {
  dark: "bg-ink text-white shadow-btn hover:-translate-y-0.5 hover:bg-black",
  outline: "border border-[#dcdde0] bg-white text-ink hover:border-ink hover:bg-ink hover:text-white",
};

const sizes: Record<Size, string> = {
  xs: "h-[34px] px-4 text-xs",
  sm: "h-10 px-5 text-[13px]",
  md: "h-[46px] px-6 text-sm",
  lg: "h-[54px] px-[30px] text-[15px]",
};

export function buttonClass(variant: Variant = "dark", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

type Props = {
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

export default function Button({ href = "#", variant = "dark", size = "md", className = "", children }: Props) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)}>
      {children}
    </Link>
  );
}
