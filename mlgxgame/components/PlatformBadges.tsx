const LABEL = { pc: "PC", android: "Android", ios: "iPhone" } as const;

export default function PlatformBadges({
  platforms,
}: {
  platforms: ("pc" | "android" | "ios")[];
}) {
  return (
    <>
      {platforms.map((p) => (
        <span
          key={p}
          className="rounded-md bg-foreground/10 px-1.5 py-0.5 text-xs font-medium leading-none text-foreground/80"
        >
          {LABEL[p]}
        </span>
      ))}
    </>
  );
}