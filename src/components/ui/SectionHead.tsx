import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  leadClassName?: string;
};

export default function SectionHead({ eyebrow, title, lead, leadClassName = "text-muted" }: Props) {
  return (
    <Reveal className="relative z-10 mx-auto max-w-[900px] text-center">
      <p className="mb-[18px] text-sm font-medium text-muted">{eyebrow}</p>
      <h2 className="text-[30px] leading-[1.22] font-semibold tracking-[-0.025em] sm:text-[42px] xl:text-[48px]">
        {title}
      </h2>
      <p className={`mt-[22px] text-[15px] leading-[1.65] ${leadClassName}`}>{lead}</p>
    </Reveal>
  );
}
