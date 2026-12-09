import "./PrivateBadge.css";

export const LockIcon = ({ className = "lock-icon" }: { className?: string }) => (
  <svg
    className={className}
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

/* Marks a card whose case study needs a password. */
const PrivateBadge = () => (
  <span className="private-badge">
    <LockIcon />
    Private
  </span>
);

export default PrivateBadge;
