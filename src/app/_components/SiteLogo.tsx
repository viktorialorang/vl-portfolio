import Image from "next/image";
import signature from "@/assets/logo-signature.png";

/**
 * Лого: підпис від руки й зірочка, що мерехтить, росте й повертається, як нова ідея. Зірочка окремий SVG поверх картинки,
 * бо анімується окремо (клас `site-logo-sparkle` у `globals.css`).
 */
export function SiteLogo() {
  return (
    <span className="relative inline-block pr-4">
      <Image src={signature} alt="Viktoria Lorang" priority className="h-8 w-auto md:h-12" />
      <svg
        aria-hidden="true"
        viewBox="-16 -16 32 32"
        className="site-logo-sparkle absolute fill-highlight"
        style={{ left: "calc((100% - 1rem) * 0.943 + 0.625rem)", top: "22%", width: "7%" }}
      >
        <path d="M0 -16Q2 -2 16 0Q2 2 0 16Q-2 2 -16 0Q-2 -2 0 -16Z" />
      </svg>
    </span>
  );
}
