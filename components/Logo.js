// LONELY brand mark — a lone crescent moon over a single teardrop,
// built from the brand palette (Forest Green / Hot Pink / Butter Cream).
export default function Logo({ className = "w-8 h-8", ...props }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <rect width="40" height="40" rx="20" fill="#1E3B2F" />
      <path
        d="M24.2 11.8c-4.9.9-8.6 5.2-8.6 10.4 0 5.8 4.7 10.6 10.6 10.6 1.9 0 3.6-.5 5.2-1.4-2-.1-3.9-.9-5.4-2.4-3.9-3.9-3.9-10.2 0-14.1.6-.6 1.3-1.1 2-1.5-1.2-.7-2.5-1.2-3.8-1.6z"
        fill="#F4EAD5"
      />
      <path
        d="M14 24.2c1.9 0 3.5 1.5 3.5 3.5 0 1.6-2.4 4.3-3.1 5.1-.2.2-.6.2-.8 0-.7-.8-3.1-3.5-3.1-5.1 0-2 1.5-3.5 3.5-3.5z"
        fill="#FF3EA5"
      />
    </svg>
  );
}
