export default function SeloMark({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="29" stroke="#d0a347" strokeWidth="2" />
      <circle cx="32" cy="32" r="24" stroke="#3f7d4b" strokeWidth="1" strokeDasharray="2 4" />
      <path d="M25 19h10l-1 8c6 2 9 7 9 13 0 7-5 12-11 12s-11-5-11-12c0-6 3-11 9-13l-1-8Z" fill="#d0a347" />
      <path d="M35 22h8c4 0 6 3 6 6s-2 6-6 6h-3" stroke="#d0a347" strokeWidth="3" strokeLinecap="round" />
      <path d="M26 36c4 2 8 2 12 0M25 42c5 2 10 2 14 0" stroke="#5b291f" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 14l3 3-3 3-3-3 3-3ZM46 44l3 3-3 3-3-3 3-3Z" fill="#9e3327" />
    </svg>
  );
}