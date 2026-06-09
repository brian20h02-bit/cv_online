interface TechIconProps {
  className?: string;
}

export function ReactIcon({ className }: TechIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="2" fill="#61DAFB" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4"
        fill="none"
        stroke="#61DAFB"
        strokeWidth="1"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4"
        fill="none"
        stroke="#61DAFB"
        strokeWidth="1"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4"
        fill="none"
        stroke="#61DAFB"
        strokeWidth="1"
        transform="rotate(120 12 12)"
      />
    </svg>
  );
}

export function NextJsIcon({ className }: TechIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" className="text-foreground" />
      <path
        d="M8 7.5v9l7-4.5-7-4.5z"
        fill="#0B1020"
      />
      <path
        d="M15.5 7.5h1.5v9h-1.5l-3.5-5.5v5.5h-1.5v-9h1.5l3.5 5.5v-5.5z"
        fill="#0B1020"
      />
    </svg>
  );
}

export function TypeScriptIcon({ className }: TechIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="3" fill="#3178C6" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fill="white"
        fontSize="10"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        TS
      </text>
    </svg>
  );
}

export function TailwindIcon({ className }: TechIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 6c-2.5 0-4 1.25-4.5 3.75 0.9-1.25 1.95-1.725 3.15-1.425 0.685 0.17 1.17 0.665 1.71 1.215 0.88 0.88 1.9 1.9 4.14 1.9 2.5 0 4-1.25 4.5-3.75-0.9 1.25-1.95 1.725-3.15 1.425-0.685-0.17-1.17-0.665-1.71-1.215-0.88-0.88-1.9-1.9-4.14-1.9zM6 12c-2.5 0-4 1.25-4.5 3.75 0.9-1.25 1.95-1.725 3.15-1.425 0.685 0.17 1.17 0.665 1.71 1.215 0.88 0.88 1.9 1.9 4.14 1.9 2.5 0 4-1.25 4.5-3.75-0.9 1.25-1.95 1.725-3.15 1.425-0.685-0.17-1.17-0.665-1.71-1.215-0.88-0.88-1.9-1.9-4.14-1.9z"
        fill="#38BDF8"
      />
    </svg>
  );
}

export function NodeJsIcon({ className }: TechIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2L3 7v10l9 5 9-5V7L12 2z"
        fill="#339933"
        opacity="0.9"
      />
      <text
        x="12"
        y="15"
        textAnchor="middle"
        fill="white"
        fontSize="7"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        node
      </text>
    </svg>
  );
}

export function ExpressIcon({ className }: TechIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="3" fill="#1A2235" stroke="rgba(255,255,255,0.1)" />
      <text
        x="12"
        y="15"
        textAnchor="middle"
        fill="#F9FAFB"
        fontSize="8"
        fontWeight="600"
        fontFamily="system-ui, sans-serif"
      >
        ex
      </text>
    </svg>
  );
}

export function PostgreSQLIcon({ className }: TechIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="3" fill="#336791" />
      <text
        x="12"
        y="15"
        textAnchor="middle"
        fill="white"
        fontSize="7"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        PG
      </text>
    </svg>
  );
}

export function MySQLIcon({ className }: TechIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="3" fill="#00758F" />
      <text
        x="12"
        y="15"
        textAnchor="middle"
        fill="white"
        fontSize="7"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        SQL
      </text>
    </svg>
  );
}

export function SupabaseIcon({ className }: TechIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2L4 18h6l2-8 2 8h6L12 2z"
        fill="#3ECF8E"
      />
    </svg>
  );
}

export function GitIcon({ className }: TechIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-4 9.5c0-.83.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5V17h-8v-2.5z"
        fill="#F05032"
      />
    </svg>
  );
}

export function GitHubIcon({ className }: TechIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        className="text-foreground"
        d="M12 2C6.477 2 2 6.484 2 12.021c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.021C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function VercelIcon({ className }: TechIconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 2L22 20H2L12 2z" fill="currentColor" className="text-foreground" />
    </svg>
  );
}
