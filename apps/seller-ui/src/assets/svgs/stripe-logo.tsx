import * as React from "react";

const StripeLogo = (props: any) => (
  <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 28.87 28.87"
  width={25}
  height={25}
  id="stripe"
  {...props}
  >
     <g id="Layer_2">
    <g id="Layer_1-2">
      <rect
        width={28.87}
        height={28.87}
        rx={6.48}
        ry={6.48}
        style={{
          fill: "#6772e5",
        }}
      />
      <path
        d="M13.3 11.2c0-.69.57-1.49 1.49-1.49
        0 0 4.37 1.13 7.24 11.6
        0 0 1.13 4.37 1.13V7.24
        c0-.69-.57-1.49-1.49-1.49H6.24
        c-.69 0-1.49.57-1.49 1.49v14.4
        c0 .69.57 1.49 1.49 1.49h7.06z"
        style={{
          fill: "#fff",
          fillRule: "evenodd",
        }}
      />
    </g>
  </g>
  </svg>
);

export default StripeLogo;
