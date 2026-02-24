export function SortIcon({ sortDirection = "up" }) {
  return (
    <svg
      width="15"
      height="11"
      viewBox="0 0 15 11"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        transform: sortDirection === "up" ? "rotate(0deg)" : "rotate(180deg)",
      }}
    >
      <g clip-path="url(#clip0_1407_3362)">
        <path
          d="M13.0089 1.48444L14.6591 3.1347L7.63677 10.1571L0.614391 3.1347L2.26465 1.48444L7.63677 6.84486L13.0089 1.48444Z"
          fill="white"
        />
      </g>
      <defs>
        <clipPath id="clip0_1407_3362">
          <rect
            width="14.5"
            height="10.9434"
            fill="white"
            transform="matrix(-1 0 0 1 14.5 0)"
          />
        </clipPath>
      </defs>
    </svg>
  );
}
