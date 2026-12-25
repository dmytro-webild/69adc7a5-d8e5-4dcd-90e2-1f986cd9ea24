import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

export type QuoteItem = {
  quote?: string;
  name: string;
  role?: string;
  caption?: string;
  avatarSrc?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export type MaskedLineQuoteCarouselProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  items?: QuoteItem[];
  autoplayMs?: number;
  ariaLabel?: string;
  className?: string;
};

type SlideSplit = { quote: SplitText; person: SplitText[]; avatar: HTMLElement };

const motionSettings = {
  travel: 110,
  hiddenAvatarScale: 0.72,
  ease: { progressFill: "none", out: "expo.out", in: "expo.out" },
  quote: { outDuration: 1.5, inDuration: 1.5, inDelay: 0.3, stagger: 0.055 },
  person: { outDuration: 1.3, inDuration: 1.3, stagger: 0.06, outDelay: 0, inDelay: 0.3 },
  avatar: { outDuration: 1.3, inDuration: 1.3, outDelay: 0, inDelay: 0.3 },
  progress: { outDuration: 0.52, restartDelay: 0.53 },
  unlockBeforeEnd: 0.7,
};

const ARROW =
  "M0 8.88482V6.76069L13.2244 6.78353L12.8362 6.3724L7.94837 1.50745L9.41014 0L17.2672 7.81133L9.43298 15.6455L7.94837 14.1381L13.2473 8.86198L0 8.88482Z";

const defaultQuotes: QuoteItem[] = [
  {
    name: "Sophia L.",
    caption: "Organic apparel perfection",
    quote: "The organic apparel and tote are exceptionally well-made. Lankora's minimalist design really shows in every stitch.",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-woman-concentrated-her-thoughts-looking-into-bright-future-developing-software_197531-30800.jpg",
  },
  {
    name: "Marcus W.",
    caption: "Durable everyday totes",
    quote: "My Lankora canvas tote is remarkably sturdy and versatile. Perfect for daily commutes and carrying all my essentials.",
    imageSrc: "https://img.b2bpic.net/free-photo/company-worker-browsing-internet-research-project-using-computer-create-business-report-with-charts-data-analyzing-network-information-web-presentation-handheld-shot_482257-50935.jpg",
  },
  {
    name: "Julia H.",
    caption: "Sustainable fashion standard",
    quote: "Lankora brings organic warmth and elegance together. The soft organic cotton t-shirt has become my daily staple.",
    imageSrc: "https://img.b2bpic.net/free-photo/woman-enjoying-reading-blanket-near-window_23-2147849134.jpg",
  },
  {
    name: "David P.",
    caption: "Minimalist aesthetic win",
    quote: "Clean lines, thoughtful details, and premium texture. The artisan tote holds my sketchbooks and laptop comfortably.",
    imageSrc: "https://img.b2bpic.net/free-photo/young-woman-with-books-sitting-park-ground_23-2147911431.jpg",
  },
  {
    name: "Chloe T.",
    caption: "Loved the organic fabric",
    quote: "Breathable organic apparel paired with lightweight totes. Lankora crafted the ultimate everyday wardrobe essentials.",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-young-woman-smiling_23-2148454574.jpg",
  },
];

export default function MaskedLineQuoteCarousel({
  label = "Love from You",
  title = "What Our Community Says",
  mutedTitle,
  items = defaultQuotes,
  autoplayMs = 4000,
  ariaLabel,
  className = "",
}: MaskedLineQuoteCarouselProps) {
  const rootRef = useRef<HTMLElement>(null);
  const stageId = useId();

  let displayTitle = title;
  let displayMuted = mutedTitle;

  if (!displayMuted && title) {
    const parts = title.trim().split(/\s+/);
    if (parts.length >= 3) {
      const half = Math.ceil(parts.length / 2);
      displayTitle = parts.slice(0, half).join(" ");
      displayMuted = parts.slice(half).join(" ");
    }
  }

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const slides = [...root.querySelectorAll<HTMLElement>("[data-slide]")];
    const previousButton = root.querySelector<HTMLButtonElement>("[data-previous]");
    const nextButton = root.querySelector<HTMLButtonElement>("[data-next]");
    const progress = root.querySelector<HTMLElement>("[data-progress]");
    if (slides.length < 2 || !previousButton || !nextButton || !progress) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const controller = new AbortController();
    let activeIndex = 0;
    let progressTween: gsap.core.Tween | undefined;
    let transition: gsap.core.Timeline | null = null;
    let splitSlides: SlideSplit[] = [];
    let destroyed = false;

    const normalizeIndex = (index: number) => (index + slides.length) % slides.length;
    const profileLines = (data: SlideSplit) => data.person.flatMap((split) => split.lines);
    const updateAccessibility = () => {
      slides.forEach((slide, index) => slide.setAttribute("aria-hidden", String(index !== activeIndex)));
    };

    const startProgress = () => {
      progressTween?.kill();
      gsap.set(progress, { scaleX: 0, autoAlpha: reduce ? 0 : 1 });
      if (reduce) return;
      progressTween = gsap.to(progress, {
        scaleX: 1,
        duration: autoplayMs / 1000,
        ease: motionSettings.ease.progressFill,
        onComplete: () => requestMove(1),
      });
    };

    const goTo = (requestedIndex: number) => {
      if (!splitSlides.length) return;
      const nextIndex = normalizeIndex(requestedIndex);
      if (nextIndex === activeIndex) return;
      progressTween?.kill();

      const outgoingIndex = activeIndex;
      const outgoing = splitSlides[outgoingIndex];
      const incoming = splitSlides[nextIndex];
      const outgoingSlide = slides[outgoingIndex];
      const incomingSlide = slides[nextIndex];
      const outgoingPerson = profileLines(outgoing);
      const incomingPerson = profileLines(incoming);

      activeIndex = nextIndex;
      updateAccessibility();

      gsap.set(outgoingSlide, { autoAlpha: 1, zIndex: 1 });
      gsap.set(incomingSlide, { autoAlpha: 1, zIndex: 2 });
      gsap.set(incoming.quote.lines, { yPercent: motionSettings.travel });
      gsap.set(incomingPerson, { yPercent: motionSettings.travel });
      gsap.set(incoming.avatar, { clipPath: "circle(0% at 50% 50%)", scale: motionSettings.hiddenAvatarScale });

      transition = gsap
        .timeline({
          onComplete: () => {
            gsap.set(outgoingSlide, { autoAlpha: 0, zIndex: 0 });
            gsap.set(outgoing.quote.lines, { yPercent: motionSettings.travel });
            gsap.set(outgoingPerson, { yPercent: motionSettings.travel });
            gsap.set(outgoing.avatar, { clipPath: "circle(0% at 50% 50%)", scale: motionSettings.hiddenAvatarScale });
            transition = null;
          },
        })
        .addLabel("out", 0)
        .to(
          outgoing.quote.lines,
          {
            yPercent: -motionSettings.travel,
            duration: motionSettings.quote.outDuration,
            stagger: motionSettings.quote.stagger,
            ease: motionSettings.ease.out,
          },
          "out"
        )
        .to(
          outgoingPerson,
          {
            yPercent: -motionSettings.travel,
            duration: motionSettings.person.outDuration,
            stagger: motionSettings.person.stagger,
            ease: motionSettings.ease.out,
          },
          `out+=${motionSettings.person.outDelay}`
        )
        .to(
          outgoing.avatar,
          {
            clipPath: "circle(0% at 50% 50%)",
            scale: motionSettings.hiddenAvatarScale,
            duration: motionSettings.avatar.outDuration,
            ease: motionSettings.ease.out,
          },
          `out+=${motionSettings.avatar.outDelay}`
        )
        .addLabel("in", motionSettings.quote.inDelay)
        .to(progress, { autoAlpha: 0, duration: motionSettings.progress.outDuration, ease: motionSettings.ease.out }, "out")
        .to(
          incoming.quote.lines,
          {
            yPercent: 0,
            duration: motionSettings.quote.inDuration,
            stagger: motionSettings.quote.stagger,
            ease: motionSettings.ease.in,
          },
          "in"
        )
        .to(
          incoming.avatar,
          {
            clipPath: "circle(50% at 50% 50%)",
            scale: 1,
            duration: motionSettings.avatar.inDuration,
            ease: motionSettings.ease.in,
          },
          `in+=${motionSettings.avatar.inDelay}`
        )
        .to(
          incomingPerson,
          {
            yPercent: 0,
            duration: motionSettings.person.inDuration,
            stagger: motionSettings.person.stagger,
            ease: motionSettings.ease.in,
          },
          `in+=${motionSettings.person.inDelay}`
        )
        .call(startProgress, [], `in+=${motionSettings.progress.restartDelay}`);
    };

    const requestMove = (direction: number) => {
      if (!splitSlides.length) return;
      if (transition?.isActive()) {
        const remaining = transition.duration() - transition.time();
        if (remaining > motionSettings.unlockBeforeEnd) return;
        transition.progress(1);
      }
      goTo(activeIndex + direction);
    };

    const prepare = () => {
      const createSplit = (element: Element, slideIndex: number) =>
        SplitText.create(element, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(instance: SplitText) {
            return gsap.set(instance.lines, { yPercent: slideIndex === activeIndex ? 0 : motionSettings.travel });
          },
        });

      splitSlides = slides.map((slide, index) => ({
        quote: createSplit(slide.querySelector("[data-quote]") as Element, index),
        person: [...slide.querySelectorAll("[data-person-line]")].map((line) => createSplit(line, index)),
        avatar: slide.querySelector("[data-avatar]") as HTMLElement,
      }));

      slides.forEach((slide, index) => {
        gsap.set(slide, { autoAlpha: index === activeIndex ? 1 : 0, zIndex: index === activeIndex ? 1 : 0 });
        gsap.set(splitSlides[index].avatar, {
          clipPath: index === activeIndex ? "circle(50% at 50% 50%)" : "circle(0% at 50% 50%)",
          scale: index === activeIndex ? 1 : motionSettings.hiddenAvatarScale,
        });
      });

      updateAccessibility();
      startProgress();
    };

    previousButton.addEventListener("click", () => requestMove(-1), { signal: controller.signal });
    nextButton.addEventListener("click", () => requestMove(1), { signal: controller.signal });

    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (!destroyed) prepare();
    });

    return () => {
      destroyed = true;
      controller.abort();
      progressTween?.kill();
      transition?.kill();
      splitSlides.forEach((slide) => {
        slide.quote.revert();
        slide.person.forEach((split) => split.revert());
      });
      gsap.set(slides, { clearProps: "opacity,visibility,zIndex" });
      gsap.set(
        splitSlides.map((slide) => slide.avatar),
        { clearProps: "clipPath,transform" }
      );
      gsap.set(progress, { clearProps: "transform,opacity,visibility" });
    };
  }, [items, autoplayMs]);

  if (!items || items.length === 0) return null;

  return (
    <section
      ref={rootRef}
      aria-label={ariaLabel ?? title ?? label}
      className={`w-full bg-background py-[var(--section-space)] text-foreground [&_.split-line]:will-change-transform [&_.split-line-mask]:overflow-clip [&_[data-quote]_.split-line-mask]:[clip-path:inset(0.2em_0_0)] ${className}`}
    >
      <div className="w-[var(--container)] mx-auto">
        <header className="mb-10 lg:mb-16">
          {label && (
            <p className="mb-3 font-mono text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-foreground before:content-['/']">
              {label}
            </p>
          )}
          <h2 className="m-0 max-w-[22em] text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)]">
            {displayTitle}
            {displayMuted ? <span className="not-italic text-muted-foreground"> {displayMuted}</span> : null}
          </h2>
        </header>

        <div aria-hidden="true" className="h-[2px] overflow-hidden bg-border my-8 lg:my-12">
          <div data-progress className="h-full w-full origin-left scale-x-0 bg-foreground will-change-transform" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-[auto_1fr] lg:gap-16 lg:items-start">
          <nav aria-label="Testimonial controls" className="order-2 flex items-start gap-3 lg:order-1">
            {[
              { key: "previous", label: "Previous testimonial", flip: true },
              { key: "next", label: "Next testimonial", flip: false },
            ].map((button) => (
              <button
                key={button.key}
                type="button"
                {...{ [`data-${button.key}`]: "" }}
                aria-label={button.label}
                aria-controls={stageId}
                className="group relative grid size-12 place-items-center rounded-full text-foreground border border-border bg-card before:absolute before:inset-0 before:rounded-[inherit] before:bg-secondary before:transition-transform before:duration-[400ms] before:ease-[cubic-bezier(0.19,1,0.22,1)] hover:before:scale-[1.06] active:before:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground lg:size-14"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 z-[1] block overflow-clip rounded-[inherit] ${button.flip ? "rotate-180" : ""}`}
                >
                  <svg
                    width="18"
                    height="16"
                    viewBox="0 0 18 16"
                    fill="none"
                    className="absolute left-1/2 top-1/2 -ml-[0.5625rem] -mt-[0.5rem] block h-[1rem] w-[1.125rem] translate-x-0 text-foreground transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-[3rem]"
                  >
                    <path d={ARROW} fill="currentColor" />
                  </svg>
                  <svg
                    width="18"
                    height="16"
                    viewBox="0 0 18 16"
                    fill="none"
                    className="absolute left-1/2 top-1/2 -ml-[0.5625rem] -mt-[0.5rem] block h-[1rem] w-[1.125rem] -translate-x-[3rem] text-foreground transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0"
                  >
                    <path d={ARROW} fill="currentColor" />
                  </svg>
                </div>
              </button>
            ))}
          </nav>

          <div id={stageId} className="order-1 grid lg:order-2">
            {items.map((item, i) => {
              const avatar = item.avatarSrc || item.imageSrc || "";
              const personRole = item.caption || item.role || "";
              return (
                <article
                  key={`${item.name}-${i}`}
                  data-slide
                  aria-hidden={i !== 0}
                  className={`col-start-1 row-start-1 flex min-w-0 flex-col ${i === 0 ? "" : "invisible"}`}
                >
                  <blockquote className="m-0 max-w-[32ch] font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] leading-[1.18] tracking-[var(--heading-tracking)] text-foreground">
                    <p data-quote className="m-0">
                      {item.quote ? `“${item.quote}”` : ""}
                    </p>
                  </blockquote>
                  <footer className="mt-8 lg:mt-12 flex items-center gap-5">
                    {avatar && (
                      <div
                        data-avatar
                        className="aspect-square flex-none size-14 lg:size-16 overflow-hidden rounded-full will-change-[clip-path,transform] bg-sand"
                      >
                        <img
                          src={avatar}
                          alt={item.imageAlt || item.name}
                          width={128}
                          height={128}
                          className="block h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="leading-snug">
                      <p data-person-line className="m-0 font-sans text-[length:var(--text-body-lg)] font-medium text-foreground">
                        {item.name}
                      </p>
                      {personRole && (
                        <p
                          data-person-line
                          className="m-0 mt-1 font-mono text-[length:var(--text-small)] uppercase tracking-[var(--label-tracking)] text-muted-foreground before:content-['/']"
                        >
                          {personRole}
                        </p>
                      )}
                    </div>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
