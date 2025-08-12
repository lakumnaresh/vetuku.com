export function ARIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 8V4H8" />
      <path d="M20 8V4H16" />
      <path d="M4 16V20H8" />
      <path d="M20 16V20H16" />
      <path d="M9 12l3-3 3 3" />
      <path d="M12 15V9" />
    </svg>
  );
}
