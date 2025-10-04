import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header id="hero" className="rounded-sm w-full md:max-w-sm lg:max-w-lg mx-auto border-b-2 dark:border-none border-gray-950">
      <nav className="flex items-center justify-between px-4 py-2">
        <div className="font-bold text-gray-900 transition-colors duration-300">Sameer</div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}