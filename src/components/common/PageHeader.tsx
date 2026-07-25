interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="text-center mb-5">
      <h1 className="font-display font-extrabold text-[clamp(1.8rem,4vw,2.6rem)] text-primary tracking-[-0.03em] leading-[1.1] mb-1">
        {title}
      </h1>
      <p className="font-mono text-sm text-secondary max-w-[420px] mx-auto leading-6">
        {subtitle}
      </p>
    </div>
  );
}
