// Єдине місце, де підключаються плагіни GSAP. Клієнтські компоненти
// імпортують gsap, ScrollTrigger і useGSAP звідси, а не з пакетів напряму.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
