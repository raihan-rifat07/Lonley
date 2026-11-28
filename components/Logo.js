export default function Logo({ className = "w-8 h-8", ...props }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <rect width="40" height="40" rx="20" fill="black" />
      <path
        d="M16.5 18.625L20 15.125V16.75L16.75 20L20 23.25V24.75L16.5 21.25V27.125H15.875L12 23.25L15.25 20L12 16.75L15.875 12.875H16.5V18.625ZM13.75 23.3125L15.5625 25.125V21.5L13.75 23.3125ZM13.75 16.8125L15.5625 18.625V15L13.75 16.8125Z"
        fill="#FDFFDF"
      />
      <path
        d="M23.5 18.625L20 15.125V16.75L23.25 20L20 23.25V24.75L23.5 21.25V27.125H24.125L28 23.25L24.75 20L28 16.75L24.125 12.875H23.5V18.625ZM26.25 23.3125L24.4375 25.125V21.5L26.25 23.3125ZM26.25 16.8125L24.4375 18.625V15L26.25 16.8125Z"
        fill="#FDFFDF"
      />
    </svg>
  );
}
