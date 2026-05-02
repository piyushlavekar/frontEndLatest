import clsx from 'clsx';

export default function DifficultyBadge({ level, className }) {
  const cls =
    level === 'easy' ? 'badge-easy' : level === 'medium' ? 'badge-medium' : 'badge-hard';
  return <span className={clsx(cls, 'uppercase tracking-wide', className)}>{level}</span>;
}
