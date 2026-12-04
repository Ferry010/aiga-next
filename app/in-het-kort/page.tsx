import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, OfferteBlock, container } from "@/components/PageKit";
import Panel from "@/components/Panel";

// AIGA on one page: why it exists, who made it, how it was tested, what it costs and what to do next.
// Short enough to send to a director in one link.

export const metadata: Metadata = {
  title: "AIGA in het kort: waarom je team een AI-training nodig heeft | AIGA",
  description:
    "AI gaat snel en niemand heeft je mensen bijgepraat. AIGA leert je hele team in 2 à 3 uur wat AI is, hoe je het slim inzet en wat er niet in mag. Gemaakt door AI-expert Ferry Hoes, samen met Speakers Academy.",
  alternates: { canonical: "/in-het-kort" },
};

const facts = [
  { v: "Sinds 2017", k: "werkt Ferry Hoes met AI in organisaties" },
  { v: "50+", k: "live workshops waarin de inhoud is getest" },
  { v: "2 à 3 uur", k: "per persoon, online, met examen" },
  { v: "€249", k: "ex btw per persoon, €229 vanaf 11" },
];

function Facts() {
  return (
    <dl className="block-lilac grid grid-cols-2 gap-x-6 gap-y-7 rounded-[1.75rem] p-6 sm:p-8">
      {facts.map((f) => (
        <div key={f.v}>
          <dt className="text-3xl font-display font-bold tracking-tight text-foreground sm:text-4xl">{f.v}</dt>
          <dd className="mt-1 text-muted-foreground leading-snug">{f.k}</dd>
        </div>
      ))}
    </dl>
  );
}

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-[1.75rem] sm:text-[2.4rem] font-display font-bold text-foreground leading-[1.1] tracking-tight text-balance">{children}</h2>
);

export default function InHetKortPage() {
  return (
    <div className="min-h-screen">
      <PageHero
        crumb="AIGA in het kort"
        title="AI gaat snel. Niemand heeft je mensen bijgepraat."
        accent="Dat ligt niet aan hen."
        intro="AIGA is een online training die je hele team in 2 à 3 uur leert wat AI is, hoe je het slim inzet en wat er níet in mag. Zodat ze er meer uit halen, en jij weet dat het veilig gebeurt."
        primary={{ href: "#offerte", label: "Vraag een offerte aan" }}
        secondary={{ href: "/training#les", label: "Bekijk een echte les" }}
        aside={<Facts />}
      />

      {/* Why: efficiency and safety, never blame */}
      <section className="pb-16 sm:pb-24">
        <div className={container}>
          <H2>Waarom AIGA bestaat</H2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            AI kwam sneller dan de uitleg erbij. Je mensen gebruiken het al, elk op hun eigen manier. Ze doen hun best, alleen
            heeft niemand ze geleerd hoe het goed moet. Dat kost op twee plekken.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
            <div className="border-t-2 border-primary pt-5">
              <h3 className="text-xl font-display font-bold text-foreground">Ze halen er te weinig uit</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                De meeste mensen gebruiken AI als een zoekmachine: één vraag, één antwoord. Ze weten niet hoe je bijstuurt,
                hoe je output controleert, of hoe je AI inzet om zelf beter te worden in je vak. Er blijft veel liggen.
              </p>
            </div>
            <div className="border-t-2 border-primary pt-5">
              <h3 className="text-xl font-display font-bold text-foreground">Er gaat te veel in</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                Klantgegevens, contracten, cijfers. Ze belanden in gratis AI-tools, vaak via privé-accounts, buiten het zicht
                van de organisatie. Niet uit onwil, maar omdat niemand heeft uitgelegd waar de grens ligt.
              </p>
            </div>
          </div>
          <p className="mt-10 max-w-2xl text-xl sm:text-2xl font-display font-bold text-foreground leading-snug text-balance">
            Slim en veilig. <span className="text-primary">Het een gaat niet zonder het ander.</span>
          </p>
        </div>
      </section>

      {/* Who made it */}
      <Panel tone="tint">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <img
            src="/assets/ferry-stage.jpg"
            alt="Ferry Hoes op het podium voor een publiek"
            width={959}
            height={904}
            className="w-full max-w-md rounded-[1.75rem] object-cover shadow-[0_24px_60px_-30px_hsl(256_56%_33%/0.5)]"
          />
          <div>
            <H2>Gemaakt door iemand die met AI werkt sinds het nog geen nieuws was</H2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Ferry Hoes helpt sinds 2017 organisaties met slim en veilig AI-gebruik, van a.s.r. tot VodafoneZiggo en
              verschillende ministeries. Hij is een veelgevraagd spreker en schreef het boek Brand Humanizing, over het menselijke
              verschil in een wereld vol technologie.
            </p>
            <p className="mt-4 text-lg text-foreground leading-relaxed">
              De training is samen met Speakers Academy ontwikkeld. Zo staat er naast de inhoud ook een partner voor de kwaliteit.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <img src="/assets/brand-humanizing-logo.png" alt="Brand Humanizing Institute" className="h-14 w-auto rounded" />
              <img src="/assets/speakers-academy-logo.png" alt="Speakers Academy" className="h-14 w-auto rounded" />
            </div>
          </div>
        </div>
      </Panel>

      {/* Tested in practice */}
      <section className="py-16 sm:py-24">
        <div className={`${container} grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
          <p className="text-[6rem] sm:text-[9rem] font-display font-bold leading-[0.85] tracking-tighter text-primary">50+</p>
          <div>
            <H2>Eerst getest in de zaal, daarna pas online</H2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              De inhoud van deze training is getest in meer dan 50 live workshops. Daar gingen deelnemers er meteen mee aan de
              slag, en begonnen ze AI veilig en effectief te gebruiken in hun eigen werk. Wat werkte, zit in de training.
            </p>
            <p className="mt-4 text-lg text-foreground leading-relaxed">
              Inmiddels trainen onder meer een groot ziekenhuis en een keten van kinderdagverblijven hun mensen met AIGA.
            </p>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="pb-16 sm:pb-24">
        <div className={container}>
          <H2>Wat je krijgt</H2>
          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3">
            <div className="border-t-2 border-primary pt-5">
              <h3 className="text-xl font-display font-bold text-foreground">De teamtraining</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                Vier online modules in eigen tempo, korte video&apos;s, een toets per module en een eindexamen. Wie slaagt, krijgt
                een certificaat van deelname. €249 ex btw per persoon, €229 vanaf 11.
              </p>
              <Link href="/training" className="mt-3 inline-block font-semibold text-primary hover:underline">Bekijk de teamtraining</Link>
            </div>
            <div className="border-t-2 border-primary pt-5">
              <h3 className="text-xl font-display font-bold text-foreground">De masterclass</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                Twee uur live met Ferry voor directie en management: waar de grens ligt en wie wat bepaalt. Gratis bij de
                teamtraining vanaf 50 personen.
              </p>
              <Link href="/masterclass" className="mt-3 inline-block font-semibold text-primary hover:underline">Bekijk de masterclass</Link>
            </div>
            <div className="border-t-2 border-primary pt-5">
              <h3 className="text-xl font-display font-bold text-foreground">Weinig werk voor jou</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                Jij deelt één link. Wij zetten alles klaar, sturen je voortgangsupdates en herinneren wie nog niet begonnen is.
              </p>
              <Link href="/gereedheidscan" className="mt-3 inline-block font-semibold text-primary hover:underline">Doe eerst de gratis AI-risicocheck</Link>
            </div>
          </div>
        </div>
      </section>

      <OfferteBlock title="Weet binnen één werkdag wat het kost voor jouw team." source="AIGA in het kort, offerte aanvraag" />
    </div>
  );
}
