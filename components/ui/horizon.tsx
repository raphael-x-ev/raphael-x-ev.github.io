/**
 * Noctilucent horizon: a dark planet limb with an aqua/ultramarine glow.
 * The planet fill ends at #090d16 so it blends into the page background.
 */
export function Horizon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 1440 340"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient
          id="horizon-limb"
          x1="0"
          y1="0"
          x2="1440"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#2e4ad1" stopOpacity="0" />
          <stop offset="0.12" stopColor="#2e4ad1" stopOpacity="0.55" />
          <stop offset="0.3" stopColor="#8ceaef" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#f4feff" />
          <stop offset="0.7" stopColor="#8ceaef" stopOpacity="0.95" />
          <stop offset="0.88" stopColor="#2e4ad1" stopOpacity="0.55" />
          <stop offset="1" stopColor="#2e4ad1" stopOpacity="0" />
        </linearGradient>

        <linearGradient
          id="horizon-body"
          x1="720"
          y1="140"
          x2="720"
          y2="340"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#101b31" />
          <stop offset="0.28" stopColor="#0b111e" />
          <stop offset="1" stopColor="#090d16" />
        </linearGradient>

        <filter
          id="horizon-blur-wide"
          x="-250"
          y="-200"
          width="1940"
          height="800"
          filterUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation="28" />
        </filter>
        <filter
          id="horizon-blur-mid"
          x="-200"
          y="-160"
          width="1840"
          height="720"
          filterUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter
          id="horizon-blur-tight"
          x="-160"
          y="-120"
          width="1760"
          height="640"
          filterUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>

      {/* Outer atmosphere — drawn before the planet so only the halo shows above the limb. */}
      <ellipse
        cx="720"
        cy="610"
        rx="1030"
        ry="470"
        stroke="#2e4ad1"
        strokeOpacity="0.8"
        strokeWidth="46"
        filter="url(#horizon-blur-wide)"
      />
      <ellipse
        cx="720"
        cy="610"
        rx="1030"
        ry="470"
        stroke="#4f6bff"
        strokeOpacity="0.75"
        strokeWidth="18"
        filter="url(#horizon-blur-mid)"
      />

      {/* Planet body */}
      <ellipse cx="720" cy="610" rx="1030" ry="470" fill="url(#horizon-body)" />

      {/* Soft bloom hugging both sides of the limb */}
      <ellipse
        cx="720"
        cy="610"
        rx="1032"
        ry="472"
        stroke="#4f6bff"
        strokeOpacity="0.55"
        strokeWidth="24"
        filter="url(#horizon-blur-mid)"
      />
      <ellipse
        cx="720"
        cy="610"
        rx="1030"
        ry="470"
        stroke="#8ceaef"
        strokeOpacity="0.7"
        strokeWidth="12"
        filter="url(#horizon-blur-tight)"
      />

      {/* Bright core line */}
      <ellipse
        cx="720"
        cy="610"
        rx="1030"
        ry="470"
        stroke="url(#horizon-limb)"
        strokeWidth="4.5"
      />
      <ellipse
        cx="720"
        cy="610"
        rx="1030"
        ry="470"
        stroke="url(#horizon-limb)"
        strokeOpacity="0.55"
        strokeWidth="1.4"
      />
    </svg>
  );
}
