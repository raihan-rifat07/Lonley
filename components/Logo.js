export default function Logo({ className = "w-8 h-8", ...props }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
      <rect width="48" height="48" rx="24" fill="#1E3B2F" />
      <path d="M29.1 8.8c-7.3 1.1-12.8 7.5-12.8 15.1 0 8.3 6.7 15 15 15 2.7 0 5.2-.7 7.4-2-2.9-.2-5.6-1.5-7.7-3.6-5.5-5.5-5.5-14.4 0-19.9.9-.9 1.9-1.6 3-2.2-1.5-1-3.2-1.8-4.9-2.4Z" fill="#F4EAD5" />
      <path d="M15.4 27.2c2.2 0 4 1.8 4 4 0 1.9-2.8 5-3.6 6-.2.3-.7.3-.9 0-.8-1-3.6-4.1-3.6-6 0-2.2 1.8-4 4.1-4Z" fill="#FF3EA5" />
      <path d="m35.5 12.1 1 2.3 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1 1-2.3Z" fill="#FF3EA5" />
    </svg>
  );
}
