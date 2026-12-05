import { useState } from "react";
import { Calendar, Clock, MapPin, ExternalLink, Music2, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { getEvent, isRegistrationOpen, postersFor } from "@/lib/events";

const event = getEvent("ottawa-takeover-2027-01-16");
const labels = {
  en: { featured: "Featured SHAMS Event", limited: "Limited tickets", register: "Register on Zeffy", newTab: "Opens in a new tab", details: "About the event", expect: "What to expect", poster: "Enlarge poster", alt: ["Ottawa Takeover event poster with an oud and stethoscope, January 16, 2027, Cello Events, Ottawa.", "A Night Shift to Remember poster with a prescription-style invitation and tea, for the SHAMS Ottawa networking night."] },
  ar: { featured: "فعالية شمس المميّزة", limited: "التذاكر محدودة", register: "سجّل عبر Zeffy", newTab: "يفتح في علامة تبويب جديدة", details: "عن الفعالية", expect: "ماذا ينتظركم؟", poster: "تكبير الملصق", alt: ["ملصق ملتقى شمس في أوتاوا باللغة الإنجليزية، مع عود وسماعة طبية، 16 يناير 2027، سيلو إيفنتس، أوتاوا.", "ملصق باللغة الإنجليزية بعنوان مناوبة ليلية لا تُنسى، مع دعوة بتصميم وصفة طبية وكوب شاي لأمسية شمس في أوتاوا."] },
};

/** One homepage spotlight, using the shared event and its Toronto-date lifecycle. */
export default function OttawaEventFeature() {
  const { language } = useLanguage();
  const lang = language === "ar" ? "ar" : "en";
  const c = labels[lang];
  const text = event[lang];
  const posters = postersFor(event, lang);
  const [selected, setSelected] = useState<number | null>(null);
  if (!isRegistrationOpen(event)) return null;

  const Register = () => (
    <Button asChild size="lg" className="min-h-11 h-auto whitespace-normal py-3 w-full sm:w-auto">
      <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
        {c.register}<ExternalLink aria-hidden="true" /><span className="sr-only">{c.newTab}</span>
      </a>
    </Button>
  );

  return (
    <section id="ottawa-event" aria-labelledby="ottawa-event-title" className="py-7 md:py-10 bg-background border-y border-primary/20">
      <div className={`container px-4 mx-auto ${lang === "ar" ? "font-cairo" : ""}`} dir={lang === "ar" ? "rtl" : "ltr"}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-10 items-center">
          <div className="min-w-0 space-y-3 text-start">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs font-semibold uppercase text-primary">{c.featured}</span>
              <Badge variant="secondary">{c.limited}</Badge>
            </div>
            <h2 id="ottawa-event-title" className="text-2xl md:text-3xl font-bold leading-tight text-foreground">{text.title}</h2>
            <p className="font-semibold text-base text-foreground">{text.subtitle}</p>
            <p className="flex items-center gap-2 text-primary font-medium"><Music2 className="w-4 h-4 shrink-0" aria-hidden="true" />{text.tagline}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{text.summary}</p>
            <dl className="space-y-2 text-sm text-foreground py-1">
              {[{ icon: Calendar, value: text.date, label: lang === "ar" ? "التاريخ" : "Date" }, { icon: Clock, value: text.time, label: lang === "ar" ? "الوقت" : "Time" }, { icon: MapPin, value: text.place, label: lang === "ar" ? "المكان" : "Location" }].map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex gap-2 items-start"><Icon className="w-4 h-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" /><dt className="sr-only">{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <Register />
            <details className="border-t border-border pt-2">
              <summary className="min-h-11 flex items-center cursor-pointer text-sm font-semibold text-primary rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{c.details}<span aria-hidden="true" className="ms-2">+</span></summary>
              <div className="space-y-3 pb-2 text-sm leading-relaxed">
                <p className="text-muted-foreground">{text.description}</p>
                <h3 className="font-semibold text-foreground">{c.expect}</h3>
                <ul className="list-disc ps-5 space-y-1 text-muted-foreground">{text.expectations?.map(item => <li key={item}>{item}</li>)}</ul>
                <p className="font-medium text-foreground">{text.audience}</p>
                <Register />
              </div>
            </details>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 min-w-0">
            {posters.map((poster, i) => (
              <Button key={poster.key} variant="ghost" className="group relative h-auto p-0 w-full max-w-[180px] sm:max-w-[220px] lg:max-w-[240px] rounded-lg overflow-hidden border border-border shrink-0 motion-safe:transition-transform motion-safe:hover:-translate-y-1" aria-label={`${c.poster} ${i + 1}`} onClick={() => setSelected(i)}>
                <img src={poster.url} alt={c.alt[i]} width={1080} height={1350} loading="lazy" decoding="async" className="w-full h-auto object-contain" />
                <span className="absolute bottom-2 end-2 bg-background text-foreground rounded-md p-2 shadow-sm"><ZoomIn aria-hidden="true" /></span>
              </Button>
            ))}
          </div>
        </div>
      </div>
      <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
        <DialogContent className={`max-w-2xl max-h-[90dvh] overflow-y-auto ${lang === "ar" ? "font-cairo" : ""}`} dir={lang === "ar" ? "rtl" : "ltr"}>
          <DialogHeader className="text-start sm:text-start"><DialogTitle className="pe-6 leading-snug">{text.title}</DialogTitle><DialogDescription>{text.date} · {text.time}</DialogDescription></DialogHeader>
          <Register />
          {selected !== null && <img src={posters[selected]?.url} alt={c.alt[selected]} width={1080} height={1350} className="w-full h-auto rounded-md" />}
        </DialogContent>
      </Dialog>
    </section>
  );
}