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
};