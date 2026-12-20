import Img from "./Img";

type Props = {
  avatars: string[];
  /** sm = trust pill, lg = scales with the surrounding font size (statement) */
  size?: "sm" | "lg";
  className?: string;
};

export default function AvatarStack({ avatars, size = "sm", className = "" }: Props) {
  const item =
    size === "sm"
      ? "size-[26px] border-2 [&:not(:first-child)]:-ml-2.5"
      : "size-[0.88em] border-[3px] [&:not(:first-child)]:-ml-[0.28em]";

  return (
    <span className={`inline-flex items-center ${className}`}>
      {avatars.map((src) => (
        <Img
          key={src}
          src={`/images/${src}`}
          width={120}
          height={120}
          className={`${item} shrink-0 rounded-full border-white bg-sky-2 object-cover`}
          phClassName={`p-0! text-transparent! rounded-full! ${size === "lg" ? "text-[length:inherit]!" : ""}`}
        />
      ))}
    </span>
  );
}
