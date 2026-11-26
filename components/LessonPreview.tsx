'use client';
import { useRef } from "react";
import { trackEvent } from "@/lib/track";

// A real lesson from the teamtraining (module 3, les 3.2), in a frame that looks like the LMS a
// participant sees: the lesson list on the left, the video, the summary under it. Show, don't tell:
// a buyer can watch exactly what their team will get. Subtitles are on by default for sound-off viewing.

const LESSONS = [
  { title: "Les 3: Slim werken met AI", time: "0:16", done: true },
  { title: "Les 3.1: Anatomie van een goede prompt", time: "2:21", done: true },
  { title: "Les 3.2: Itereren, het is een gesprek", time: "1:29", current: true },
  { title: "Les 3.3: Herbruikbare patronen", time: "1:16" },
  { title: "Les 3.4: Prompten en de tools", time: "0:32" },
  { title: "Les 3.5: Output controleren", time: "1:08" },
  { title: "Les 3.6: De valkuilen", time: "1:23" },
];

const MODULES = ["Module 1 · Begrijpen wat AI is", "Module 2 · Veilig en verantwoord werken"];

function Check({ on }: { on?: boolean }) {
  return on ? (
    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.4" aria-hidden>
        <path d="M5 12l5 5L20 7" />
      </svg>
    </span>
  ) : (
    <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 border-border" />
  );
}

export default function LessonPreview() {
  const played = useRef(false);

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-[0_30px_70px_-40px_hsl(256_56%_33%/0.45)]">
      {/* Top bar, like the LMS */}
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3.5 sm:px-6">
        <span className="font-display text-[1.0625rem] font-bold text-foreground">AI Geletterdheid</span>
        <span className="hidden text-sm text-muted-foreground sm:inline">Module 3 · Slim werken met AI</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[18rem_minmax(0,1fr)]">
        {/* Lesson list (desktop): the participant's view of where they are */}
        <aside className="hidden border-r border-border bg-[hsl(36_38%_98%)] p-5 lg:block" aria-label="Lessen in deze module">
          <p className="text-sm font-bold text-foreground">Module 3 · 3 van 7 lessen</p>
          <div className="mt-2 h-1.5 rounded-full bg-[hsl(256_60%_94%)]">
            <div className="h-1.5 w-[37%] rounded-full bg-primary" />
          </div>
          <ul className="mt-5 space-y-1 text-sm text-muted-foreground">
            {MODULES.map((m) => (
              <li key={m} className="flex items-start gap-2.5 py-1.5">
                <Check on />
                <span>{m}</span>
              </li>
            ))}
            <li className="pt-2 font-bold text-foreground">Module 3 · Slim werken met AI</li>
          </ul>
          <ol className="mt-2 space-y-0.5">
            {LESSONS.map((l) => (
              <li
                key={l.title}
                className={`flex items-start gap-2.5 rounded-xl px-2.5 py-2 ${l.current ? "bg-[hsl(257_70%_95%)]" : ""}`}
                aria-current={l.current ? "step" : undefined}
              >
                <Check on={l.done} />
                <span className="min-w-0">
                  <span className={`block text-sm leading-snug ${l.current ? "font-bold text-foreground" : "text-foreground/85"}`}>{l.title}</span>
                  <span className="block text-xs text-muted-foreground">Video · {l.time} min</span>
                </span>
              </li>
            ))}
          </ol>
        </aside>

        {/* The lesson itself */}
        <div className="min-w-0 p-4 sm:p-6">
          <video
            className="aspect-video w-full rounded-2xl bg-black"
            controls
            playsInline
            preload="metadata"
            poster="/media/les-3-2-poster.jpg"
            onPlay={() => {
              if (!played.current) {
                played.current = true;
                trackEvent("lesson_preview_play", { les: "3.2" });
              }
            }}
          >
            <source src="/media/les-3-2.mp4" type="video/mp4" />
            <track kind="captions" src="/media/les-3-2.nl.vtt" srcLang="nl" label="Nederlands" default />
          </video>

          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">Les 3.2: Itereren, het is een gesprek</h3>
            <span className="text-sm text-muted-foreground">Video · 1:29 min</span>
          </div>
          <p className="mt-3 max-w-[65ch] leading-relaxed text-muted-foreground">
            Veel mensen denken dat prompten één keer iets intikken is en hopen op het juiste antwoord. Maar zo werkt het
            niet. Prompten is een gesprek, geen knop waar je één keer op drukt. Het eerste antwoord dat je krijgt is een
            startpunt, geen eindpunt. Net als bij een collega stuur je bij: maak het korter, schrijf het losser, geef me
            drie varianten, focus alleen op dit deel.
          </p>

          {/* What follows in the LMS: a check-off, then the next lesson; the toets closes the module */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm" aria-hidden="true">
            <span className="text-muted-foreground">Vorige</span>
            <span className="rounded-full bg-primary px-5 py-2 font-bold text-white">Afgerond</span>
            <span className="text-muted-foreground">Volgende: Herbruikbare patronen</span>
          </div>
        </div>
      </div>
    </div>
  );
}
