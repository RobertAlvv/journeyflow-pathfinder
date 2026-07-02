import { CalendarHeart, GraduationCap, Home, User } from "lucide-react";

type NavItem = {
  id: string;
  label: string;
  icon: typeof Home;
  active?: boolean;
};

const items: readonly NavItem[] = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "clases", label: "Clases", icon: GraduationCap, active: true },
  { id: "eventos", label: "Eventos", icon: CalendarHeart },
  { id: "perfil", label: "Perfil", icon: User },
];

export function BottomNav() {
  return (
    <nav className="sticky bottom-0 z-30 mt-6 border-t border-border/30 bg-background/95 backdrop-blur-md">
      <ul className="mx-auto grid max-w-md grid-cols-4 px-2 pb-4 pt-3">
        {items.map(({ id, label, icon: Icon, active }) => (
          <li key={id} className="grid place-items-center">
            <button
              type="button"
              className={
                "flex flex-col items-center gap-1.5 py-1 " +
                (active ? "text-foreground" : "text-muted-foreground/70")
              }
            >
              <Icon className="h-5 w-5" strokeWidth={active ? 2 : 1.5} />
              <span
                className={
                  "text-[10px] uppercase tracking-[0.18em] " +
                  (active ? "font-semibold" : "font-medium")
                }
              >
                {label}
              </span>
              <span
                className={
                  "h-1 w-1 rounded-full " +
                  (active ? "bg-foreground" : "bg-transparent")
                }
                aria-hidden="true"
              />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}