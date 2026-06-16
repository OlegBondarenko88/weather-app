type StatBubbleProps = {
  emoji: string;
  label: string;
  value: string;
  className?: string;
  valueClassName?: string;
};

export function StatBubble({
  emoji,
  label,
  value,
  className = '',
  valueClassName = '',
}: StatBubbleProps) {
  return (
    <div
      className={`win98-sunken flex flex-col items-center justify-center px-card-x py-card-y text-center ${className}`.trim()}
    >
      <p className='text-lead' aria-hidden='true'>
        {emoji}
      </p>
      <p className='mt-inline-tight text-caption font-bold uppercase'>
        {label}
      </p>
      <p className={`font-bold text-lead ${valueClassName}`.trim()}>{value}</p>
    </div>
  );
}
