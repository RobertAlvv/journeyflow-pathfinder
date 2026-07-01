import { BookOpen, Home, Leaf, User } from "lucide-react";

type NavItem = {
  id: string;
  label: string;
  icon: typeof Home;
  active?: boolean;
};

const items: readonly NavItem[] = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "clases", label: "Clases", icon: BookOpen },
  { id: "pensum", label: "Pensum", icon: Leaf, active: true },
  { id: "perfil", label: "Perfil", icon: User },
];

export function BottomNav() {
  return (
    <nav className="sticky bottom-0 z-30 mt-4 border-t border-border/60 bg-background/90 backdrop-blur-md">
      <ul className="mx-auto grid max-w-md grid-cols-4 px-2 pb-3 pt-2">
        {items.map(({ id, label, icon: Icon, active }) => (
          <li key={id} className="grid place-items-center">
            <button
              type="button"
              className={
                "flex flex-col items-center gap-1 py-1 text-[11px] " +
                (active
                  ? "text-olive"
                  : "text-muted-foreground")
              }
            >
              <Icon className="h-5 w-5" strokeWidth={active ? 2.25 : 1.75} />
              <span
                className={
                  active
                    ? "font-semibold uppercase tracking-[0.14em]"
                    : "uppercase tracking-[0.14em]"
                }
              >
                {label}
              </span>
              {active && (
                <span className="h-1 w-1 rounded-full bg-ember" aria-hidden="true" />
              )}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}