import type { ContentStatus } from '../content';

interface StatusChipProps {
  status: ContentStatus;
}

const STATUS_STYLES: Record<ContentStatus, string> = {
  'To Do': 'bg-white text-[#111111] border-[#111111]',
  'In Progress': 'bg-[#FFDF80] text-[#111111] border-[#111111]',
  Published: 'bg-[#161C1A] text-[#FFDF80] border-[#111111]',
};

export function StatusChip({ status }: StatusChipProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-xs font-bold rounded-full border-[2.5px] whitespace-nowrap shrink-0 ${STATUS_STYLES[status]}`}
    >
      {status}
    </span>
  );
}
