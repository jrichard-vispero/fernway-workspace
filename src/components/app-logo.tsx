import type { SVGProps } from "react";

export function AppLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={500}
      height={500}
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
      {...props}
    >
      <path d="M3 21C3 10.5 9.5 3.5 21 3c-.5 11.5-7.5 18-18 18ZM5.4 19.6l.9.9 3.3-3.3 3.6.3.2-1.3-2.5-.2 2.6-2.6 3.3.2.1-1.3-2.1-.1 3.4-3.4-.9-.9-3.4 3.4-.1-2.1-1.3.1.2 3.3-2.6 2.6-.2-2.5-1.3.2.3 3.6-3.5 3.1Z" />
    </svg>
  );
}
