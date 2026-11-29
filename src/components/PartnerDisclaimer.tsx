export function PartnerDisclaimer({ className = "" }: { className?: string }) {
  return (
    <p
      className={`text-xs leading-relaxed ${className.includes("text-") ? "" : "text-muted"} ${className}`}
    >
      Independent LifeWave Brand Partner site. Not an official LifeWave, Inc.
      corporate website. LifeWave® and product names are trademarks of their
      respective owners, used for identification. Shopping and enrollment happen
      on the official LifeWave platform via referral links. Income results vary;
      examples are not earnings guarantees.
    </p>
  );
}
