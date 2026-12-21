import SectionHeading from "@/components/shared/SectionHeading";

export default function BeyondCode() {
  return (
    <section id="beyond-the-code" className="py-24">
      <div className="section-container">
        <SectionHeading
          title="Beyond the Code"
          subtitle="A little about the values and causes that matter to me outside software development."
        />
        <div className="max-w-4xl mx-auto grid md:grid-cols-[1.2fr_1fr] gap-8 items-center border rounded-2xl p-7 md:p-9">
          <div>
            <p className="text-sm font-semibold text-blue-600 mb-3">Compassion • Community • Responsibility</p>
            <h3 className="text-2xl font-bold">Small acts of kindness matter.</h3>
            <p className="text-muted-foreground leading-8 mt-4">
              Outside programming, I like feeding street dogs and helping them when they are in trouble. I believe compassion should extend to animals and people around us. It reminds me to stay patient, observant, and responsible—qualities I also try to bring into teamwork and software development.
            </p>
          </div>
          <div className="rounded-xl bg-muted p-7">
            <div className="text-5xl mb-4" aria-hidden="true">🐾</div>
            <h4 className="font-semibold text-lg">Care beyond technology</h4>
            <p className="text-muted-foreground text-sm leading-7 mt-2">
              I want my work to be useful, but I also want to contribute positively to the world around me, in whatever small ways I can.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
