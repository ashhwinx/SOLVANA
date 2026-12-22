export default function BracketEyebrow({ children, className = '' }) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-[9.5px] font-medium uppercase tracking-[0.15em] text-[#4c5b6e] ${className}`}
    >
      <svg
        aria-hidden="true"
        width="5"
        height="16"
        viewBox="0 0 5 16"
        fill="none"
        className="text-[#94a3b8]"
      >
        <path
          d="M4.2 1C2 3.2 1.2 5.4 1.2 8C1.2 10.6 2 12.8 4.2 15"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
      <span>{children}</span>
      <svg
        aria-hidden="true"
        width="5"
        height="16"
        viewBox="0 0 5 16"
        fill="none"
        className="text-[#94a3b8]"
      >
        <path
          d="M0.8 1C3 3.2 3.8 5.4 3.8 8C3.8 10.6 3 12.8 0.8 15"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
