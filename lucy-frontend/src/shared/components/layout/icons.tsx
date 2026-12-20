import { IconProps } from "../../type/icon";

export const LayoutIcons = {
  Logo: ({ size = 40, ...props }: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="currentColor"
      viewBox="0 0 220 220"
      {...props}
      className=""
    >
      <defs>
        <g id="lucy-ornament-petal">
          <path
            d="M 0,-46 C -14,-50 -20,-68 -8,-78 C 0,-85 8,-85 8,-78 C 20,-68 14,-50 0,-46 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M -2,-50 C -11,-54 -13,-64 -6,-69 C -2,-72 2,-68 0,-64 C -1,-62 -4,-62 -4,-64"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 2,-50 C 11,-54 13,-64 6,-69 C 2,-72 -2,-68 0,-64 C 1,-62 4,-62 4,-64"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="0" cy="-83" r="2.2" fill="currentColor" />
        </g>
      </defs>

      <g transform="translate(110, 110)">
        <use href="#lucy-ornament-petal" transform="rotate(0)" />
        <use href="#lucy-ornament-petal" transform="rotate(45)" />
        <use href="#lucy-ornament-petal" transform="rotate(90)" />
        <use href="#lucy-ornament-petal" transform="rotate(135)" />
        <use href="#lucy-ornament-petal" transform="rotate(180)" />
        <use href="#lucy-ornament-petal" transform="rotate(225)" />
        <use href="#lucy-ornament-petal" transform="rotate(270)" />
        <use href="#lucy-ornament-petal" transform="rotate(315)" />

        <circle
          cx="0"
          cy="0"
          r="46"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="0"
          cy="0"
          r="39"
          fill="#C3A033"
          stroke="currentColor"
          strokeWidth="2.4"
        />

        <text
          x="2"
          y="18"
          textAnchor="middle"
          fontFamily="'Cinzel', 'Playfair Display', Georgia, 'Times New Roman', serif"
          fontSize="52"
          fontWeight="500"
          fill="currentColor"
          className="logo-letter"
        >
          L
        </text>
      </g>
    </svg>
  ),
  Close: ({ size = 40, ...props }: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-x preview-icon"
      {...props}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  ),
  Menu: ({ size = 40, ...props }: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-menu preview-icon"
      {...props}
    >
      <path d="M4 5h16" />
      <path d="M4 12h16" />
      <path d="M4 19h16" />
    </svg>
  ),
  Instagram: ({ size = 40, ...props }: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  Facebook: ({ size = 40, ...props }: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  TikTok: ({ size = 40, ...props }: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M19.6 7.1a6.7 6.7 0 0 1-4.1-1.4v9.2a6 6 0 1 1-5.2-5.9v3.2a2.9 2.9 0 1 0 2.1 2.8V2.5h3.1a6.7 6.7 0 0 0 4.1 4.1v.5Z" />
    </svg>
  ),
  ExternalLink: ({ size = 40, ...props }: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  ),
};
