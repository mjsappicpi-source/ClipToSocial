interface FacebookIconProps {
  className?: string;
}

export default function FacebookIcon({ className = 'w-5 h-5' }: FacebookIconProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg bg-[#1877F2] text-white shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]" fill="currentColor">
        <path d="M14.2 13.5h2.5l.6-3.2h-3.1V8.4c0-.9.4-1.7 1.7-1.7h1.5V4s-1.2-.2-2.4-.2c-2.6 0-4.3 1.5-4.3 4.3v2.2H8v3.2h2.7V21h3.5v-7.5Z" />
      </svg>
    </span>
  );
}
