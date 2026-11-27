// Роботи портфоліо: з цього списку будуються картки на головній і сторінки робіт.
import type { StaticImageData } from "next/image";
import planAndTravelCover from "@/assets/cover-plan-and-travel.jpg";

export type Project = {
  slug: string;
  title: string;
  tags: string;
  description: string;
  /** Обкладинка картки. Поки її немає, картка показує заглушку. */
  cover?: StaticImageData;
};

export const uxProjects: Project[] = [
  {
    slug: "plan-and-travel",
    title: "Plan & Travel",
    tags: "UX/UI · Mobile app · Team project",
    description: "Trip planning for groups: book, vote on stays and discuss in one app.",
    cover: planAndTravelCover,
  },
  {
    slug: "a-kids-place",
    title: "A Kids Place",
    tags: "UX/UI · Website · Redesign",
    description: "A new childcare website: clear prices, booking in two steps.",
  },
  {
    slug: "workout-booking",
    title: "Workout booking",
    tags: "UX/UI · Website · Team project",
    description: "A site for booking workouts, adapted for tablet and mobile.",
  },
];

export const graphicProjects: Project[] = [
  {
    slug: "packaging-labels",
    title: "Packaging labels",
    tags: "Graphic design · Packaging",
    description: "Label design for packaging.",
  },
  // Cava branding тимчасово прибрано з сайту. Щоб повернути, додай тут запис
  // зі slug "cava-branding": попередній текст є в історії Git.
  {
    slug: "car-dealership",
    title: "Car dealership",
    tags: "Graphic design · Branding",
    description: "Branding for a car and a car dealership.",
  },
  {
    slug: "outdoor-ads",
    title: "Outdoor ads",
    tags: "Graphic design · Advertising",
    description: "Outdoor advertising design.",
  },
];

export const allProjects = [...uxProjects, ...graphicProjects];

export const projectHref = (project: Project) => `/work/${project.slug}`;
