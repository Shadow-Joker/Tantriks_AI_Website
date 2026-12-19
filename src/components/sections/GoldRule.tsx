/** Thin gold rule with a centre diamond, placed between major sections. */
export function GoldRule() {
  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="gold-rule">
        <svg width="10" height="10" viewBox="0 0 10 10">
          <path d="M5 0L10 5L5 10L0 5Z" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}
