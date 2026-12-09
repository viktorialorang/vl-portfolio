// Зразки для сторінки «Токени». Значень тут немає: тільки класи з @theme.
// Назви класів записані повністю, щоб Tailwind їх знайшов.
import type { ReactNode } from "react";

function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-6 rounded-card border border-line bg-canvas p-6 font-sans text-body text-ink">
      {children}
    </div>
  );
}

function Sample({ name, note, children }: { name: string; note: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-caption text-ink-muted">
        {name} · {note}
      </p>
      {children}
    </div>
  );
}

const textStyles = [
  { name: "text-caption", note: "мітки в картках", className: "text-caption", sample: "UX/UI · Mobile app · Team project" },
  { name: "text-body", note: "основний текст і описи", className: "text-body", sample: "Trip planning for groups: book, vote on stays and discuss in one app." },
  { name: "text-control", note: "кнопки й посилання", className: "text-control", sample: "View my work →" },
  { name: "text-lead", note: "підзаголовок", className: "text-lead", sample: "Eight years in visual communication, now designing digital products." },
  { name: "text-heading", note: "назви в картках", className: "text-heading", sample: "Plan & Travel" },
  { name: "text-section", note: "заголовки секцій", className: "text-section text-highlight", sample: "Selected UX/UI work" },
  { name: "text-display-sm", note: "головний заголовок на телефоні", className: "text-display-sm", sample: "I start with the user’s problem" },
  { name: "text-accent-word-sm", note: "слово-акцент на телефоні", className: "font-accent text-accent-word-sm text-highlight", sample: "explain" },
  { name: "text-display", note: "головний заголовок від точки md", className: "text-display", sample: "I start with the user’s problem" },
  { name: "text-accent-word", note: "тільки слово-акцент", className: "font-accent text-accent-word text-highlight", sample: "explain" },
];

export function TextStyleSamples() {
  return (
    <Panel>
      {textStyles.map((style) => (
        <Sample key={style.name} name={style.name} note={style.note}>
          <p className={style.className}>{style.sample}</p>
        </Sample>
      ))}
    </Panel>
  );
}

const weights: { name: string; className: string; note?: string }[] = [
  { name: "font-normal", className: "text-lead font-normal" },
  { name: "font-medium", className: "text-lead font-medium" },
  { name: "font-semibold", className: "text-lead font-semibold" },
  { name: "font-bold", className: "text-lead font-bold", note: "тільки привітання «Hi, I’m Viktoria.» на головному екрані" },
];

export function WeightSamples() {
  return (
    <Panel>
      {weights.map((weight) => (
        <Sample key={weight.name} name={weight.name} note={weight.note ?? "жирність"}>
          <p className={weight.className}>I start with the user’s problem</p>
        </Sample>
      ))}
    </Panel>
  );
}

export function TransitionSample() {
  return (
    <Panel>
      <Sample name="transition-colors" note="наведи мишу: колір змінюється плавно">
        <div className="h-16 w-full rounded-control bg-accent transition-colors hover:bg-accent-hover" />
      </Sample>
    </Panel>
  );
}

export function LanguageSample() {
  return (
    <Panel>
      <Sample name="font-sans" note="англійська, шведські літери та кирилиця">
        <p className="text-lead">Hello · Hej, så här börjar jag: å ä ö · Привіт, ґ є і ї</p>
      </Sample>
    </Panel>
  );
}

const spacingSteps = [
  { name: "1", className: "size-1" },
  { name: "2", className: "size-2" },
  { name: "3", className: "size-3" },
  { name: "4", className: "size-4" },
  { name: "6", className: "size-6" },
  { name: "8", className: "size-8" },
  { name: "12", className: "size-12" },
  { name: "16", className: "size-16" },
];

export function SpacingSamples() {
  return (
    <Panel>
      <div className="flex flex-wrap items-end gap-6">
        {spacingSteps.map((step) => (
          <div key={step.name} className="flex flex-col items-center gap-2">
            <div className={`bg-accent ${step.className}`} />
            <p className="text-caption text-ink-muted">{step.name}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function ContentWidthSample() {
  return (
    <Panel>
      <Sample name="max-w-content" note="ширина контенту; на вузькому екрані стискається">
        <div className="mx-auto h-8 w-full max-w-content rounded-control bg-accent-soft" />
      </Sample>
    </Panel>
  );
}

const radii = [
  { name: "rounded-control", note: "кнопки, поля", className: "rounded-control" },
  { name: "rounded-card", note: "картки", className: "rounded-card" },
  { name: "rounded-media", note: "ілюстрація", className: "rounded-media" },
  { name: "rounded-pill", note: "перемикач мов", className: "rounded-pill" },
];

export function RadiusSamples() {
  return (
    <Panel>
      <div className="grid grid-cols-2 gap-6">
        {radii.map((radius) => (
          <Sample key={radius.name} name={radius.name} note={radius.note}>
            <div className={`h-16 w-full border border-ink-muted bg-surface ${radius.className}`} />
          </Sample>
        ))}
      </div>
    </Panel>
  );
}

const ratios = [
  { name: "aspect-portrait", note: "ілюстрація", className: "aspect-portrait" },
  { name: "aspect-cover", note: "обкладинка картки роботи", className: "aspect-cover" },
  { name: "aspect-cover-compact", note: "для вузьких карток", className: "aspect-cover-compact" },
];

export function AspectSamples() {
  return (
    <Panel>
      <div className="grid grid-cols-3 items-start gap-6">
        {ratios.map((ratio) => (
          <Sample key={ratio.name} name={ratio.name} note={ratio.note}>
            <div className={`w-full rounded-control bg-accent-soft ${ratio.className}`} />
          </Sample>
        ))}
      </div>
    </Panel>
  );
}
