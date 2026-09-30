import { getTechIcon } from "@/lib/techIcons";

/** Tech chips. Brand-coloured icons stay monochrome until the parent `.group` is hovered. */
export default function TechList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((name) => {
        const icon = getTechIcon(name);
        return (
          <li key={name} className="chip">
            {icon && (
              <span className="h-3 w-3 shrink-0 opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 [&>svg]:h-full [&>svg]:w-full">
                {icon}
              </span>
            )}
            {name}
          </li>
        );
      })}
    </ul>
  );
}
