import { Reveal } from "@/app/_animations/Reveal";
import { RevealLine } from "@/app/_animations/RevealLine";

const tools = [
  { name: "Figma", use: "Wireframes, interfaces, components and prototypes." },
  { name: "Adobe Illustrator", use: "Vector graphics and illustrations." },
  { name: "Adobe Photoshop", use: "Photo editing and image preparation." },
  { name: "Claude", use: "AI-assisted development, from Figma designs to a live website." },
];

/** «Tools I work with»: до 768 px одна колонка; від 768 px заголовок ліворуч, список праворуч, між рядками тонкі лінії. */
export function AboutTools() {
  return (
    <section id="about-tools" aria-labelledby="about-tools-title" className="px-6 md:px-12 lg:px-16">
      <Reveal>
        <div className="relative mx-auto flex w-full max-w-content flex-col gap-6 pt-6 md:flex-row lg:gap-8 lg:pt-8">
          <RevealLine />
          <h2
            id="about-tools-title"
            data-reveal="title"
            className="text-title-xs md:w-1/3 md:text-title-xs-md lg:w-5/12 lg:text-title"
          >
            Tools I <span className="block text-highlight">work with.</span>
          </h2>
          <ul className="flex max-w-prose flex-col gap-4 md:max-w-none md:flex-1">
            {tools.map((tool, index) => (
              <li key={tool.name} data-reveal="item" className="relative flex flex-col gap-1 pt-4 first:pt-0">
                {index > 0 && <RevealLine />}
                <h3 className="text-lead font-semibold">{tool.name}</h3>
                <p className="text-copy text-ink-muted">{tool.use}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
