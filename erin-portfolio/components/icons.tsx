export function Arrow({ diagonal = false, className = "" }: { diagonal?: boolean; className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {diagonal ? <path d="M5 19 19 5M5 5h14v14" /> : <path d="M4 12h16m-7-7 7 7-7 7" />}
    </svg>
  );
}

export function Asterisk({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 320" fill="none" aria-hidden="true">
      <path d="M124 0h52v114l99-57 26 45-99 58 99 57-26 45-99-57v115h-52V205l-99 57-26-45 99-57-99-58 26-45 99 57V0Z" fill="currentColor" />
    </svg>
  );
}
