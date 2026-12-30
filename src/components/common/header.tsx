import Image from "next/image";

export function Header() {
  return (
    <header className="sticky top-0 z-99 flex w-full items-center border-secondary border-b bg-background/80 p-4 backdrop-blur-xs will-change-[backgrop-filter]">
      <Image alt="Barber Pro" height={32} preload quality={100} src="/logo.png" width={131} />
    </header>
  );
}
