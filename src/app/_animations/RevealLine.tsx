/** Тонка лінія вгорі блоку, що малюється зліва направо (усередині `Reveal`). Блок повинен мати `relative`. */
export function RevealLine() {
  return <span aria-hidden="true" data-reveal="line" className="absolute inset-x-0 top-0 h-px bg-line" />;
}
