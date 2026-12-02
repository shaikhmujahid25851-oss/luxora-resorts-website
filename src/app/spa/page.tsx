import { CtaBanner, FeatureSplit } from "@/components/Sections";
import { ButtonLink, DemoNote, PageHero, Photo, SectionHeading } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { spaTreatments } from "@/data/content";
import { img } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Spa & Wellness",
  description:
    "Discover the sample LUXORA RESORTS spa: massage and facial rituals, body treatments, couples time and calming relaxation spaces. Demo content for a fictional property.",
  path: "/spa",
  image: "/images/spa-massage.jpg",
});

const steps = [
  { title: "Arrive", text: "Settle into the quiet of the spa lounge with a warm herbal infusion." },
  { title: "Unwind", text: "Slow your breathing and let the soft light and sound do their work." },
  { title: "Treat", text: "Enjoy a ritual chosen to suit your preferences, at your own pace." },
  { title: "Linger", text: "Stay on in the relaxation space as long as you like." },
];

export default function SpaPage() {
  return (
    <>
      <PageHero
        eyebrow="Spa & wellness"
        title="Rest, Renew, Return to Yourself."
        text="A quiet sanctuary of warm light, soft textures and unhurried rituals."
        image={img.spaMassage}
      />

      <FeatureSplit
        eyebrow="Spa introduction"
        title="A Sanctuary Within the Sanctuary."
        paragraphs={[
          "Our spa is designed as a retreat from the everyday: low light, natural textures and a hush that settles over you as soon as you arrive.",
          "Treatments are inspired by gentle, traditional relaxation techniques and tailored to your preferences. They are intended to help you feel relaxed and refreshed.",
        ]}
        list={["Private treatment rooms", "Relaxation lounge", "Couples suite", "Herbal infusions on arrival"]}
        image={img.spaCandles}
        secondImage={img.spaOils}
      >
        <ButtonLink href="/booking?topic=Spa%20enquiry#enquiry" variant="forest">
          Spa Enquiry
        </ButtonLink>
      </FeatureSplit>

      <section className="section bg-sand/55" aria-labelledby="treatments">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Treatment categories" title={<span id="treatments">Rituals for Every Mood</span>} text="Sample treatment categories. Menus, durations and pricing would be provided by a real property." />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {spaTreatments.map((t) => (
              <li key={t.title} className="group border border-sand bg-white">
                <Photo image={t.image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3]" />
                <div className="p-6">
                  <h3 className="text-2xl">{t.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{t.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FeatureSplit
        tone="dark"
        reverse
        eyebrow="Relaxation spaces"
        title="Places to Pause."
        paragraphs={[
          "Beyond the treatment rooms, the spa invites you to linger: a softly lit relaxation lounge, quiet corners with greenery and spaces to read, rest or simply be still.",
        ]}
        list={["Quiet lounge seating", "Soft lighting and gentle music", "Towels, robes and slippers", "Fresh water and herbal teas"]}
        image={img.spaRelax}
      />

      <section className="section" aria-labelledby="journey">
        <div className="container-x">
          <SectionHeading eyebrow="Wellness experience" title={<span id="journey">Your Spa Journey</span>} text="Our wellness philosophy is about calm spaces, attentive care and no pressure — you set the pace." />
          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-gold pt-6">
                <span className="font-serif text-4xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-20" aria-label="Spa gallery">
        <div className="container-x">
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {[img.spaMassage, img.spaRoom, img.spaCandleBoard, img.spaOils].map((g) => (
              <li key={g.src}>
                <Photo image={g} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[4/5]" />
              </li>
            ))}
          </ul>
          <DemoNote className="mt-10 max-w-4xl">
            Wellness descriptions are general and for relaxation only. They are not medical advice and no health outcomes are claimed. Guests with health conditions or who are pregnant should seek professional advice before any treatment. All spa content is demo content.
          </DemoNote>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/booking?topic=Spa%20enquiry#enquiry" variant="forest">
              Send Spa Enquiry
            </ButtonLink>
            <WhatsAppButton subject="spa & wellness" />
          </div>
        </div>
      </section>
      <CtaBanner image={img.spaCandles} />
    </>
  );
}
