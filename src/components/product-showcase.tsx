import { ScrollSequence } from "@/components/scroll-sequence"

/** Scroll-driven product renders for the home page. */
export function ProductShowcase() {
  return (
    <div className="bg-ink text-paper">
      <div className="mx-auto max-w-[1120px] px-5 pt-20 pb-6 md:px-8 md:pt-28">
        <p className="text-xs font-medium tracking-[0.18em] text-brass-bright uppercase">
          In the hand
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.02] tracking-[-0.03em]">
          See the aglet before the samples arrive.
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/60">
          Product renders for illustration. Length, inner diameter, wall, and finish are
          made to your specification. Free samples are couriered to you.
        </p>
      </div>

      <ScrollSequence
        folder="/showcase/turntable"
        frameCount={96}
        width={720}
        height={720}
        posterFrame={0}
        eyebrow="Metal aglet"
        title="Every angle of the tip."
        text="A metal aglet for shoelaces, hoodie drawcords, drawstrings, and cords. Any size, made to your exact specification."
        alt="A nickel metal aglet turning to show its open end and barrel."
      />
      <ScrollSequence
        folder="/showcase/lace"
        frameCount={97}
        width={720}
        height={720}
        posterFrame={96}
        align="right"
        eyebrow="On the cord"
        title="Fitted to your lace or cord."
        text="Tell us the cord and the size you need. Samples are made to that specification and couriered to you free."
        alt="The camera follows a white shoelace to a nickel aglet fitted on its end."
      />
      <ScrollSequence
        folder="/showcase/lineup"
        frameCount={97}
        width={1280}
        height={720}
        posterFrame={48}
        fit="contain"
        eyebrow="Finishes"
        title="Five finishes, one specification."
        text="Nickel, brass, black, gold, and antique. Another finish, or a logo embossed on the barrel, can be quoted."
        alt="Five aglets side by side in nickel, brass, black, gold, and antique finishes."
      />
    </div>
  )
}
