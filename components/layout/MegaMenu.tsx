import Link from "next/link";

export type MegaMenuItem = {
  name: string;
  href: string;
  description: string;
};

type MegaMenuProps = {
  title: string;
  items: MegaMenuItem[];
  isOpen: boolean;
  onToggle: () => void;
  onOpen: () => void;
  onClose: () => void;
};

export default function MegaMenu({
  title,
  items,
  isOpen,
  onToggle,
  onOpen,
  onClose,
}: MegaMenuProps) {
  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="theme-text inline-flex items-center gap-2 transition hover:opacity-70"
      >
        {title}

        <svg
          className={`size-4 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {isOpen && (
        <div className="absolute left-0 top-full z-50 pt-4">
          <div className="theme-surface grid w-max grid-flow-col auto-cols-max gap-4 rounded-xl border p-6 shadow-xl">
            {items.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className="theme-surface-hover w-52 rounded-lg p-3 transition"
              >
                <h3 className="theme-text mb-2 font-semibold">{item.name}</h3>

                <p className="theme-text text-sm leading-relaxed opacity-70">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
