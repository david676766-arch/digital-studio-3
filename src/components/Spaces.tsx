"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { PhotoKey } from "@/config/site";
import { Photo, Reveal, SectionHeading } from "./ui";

type SpaceId = "facade" | "living" | "pool" | "suite" | "arches";

/** Each space has its own photograph and frame proportion (matching the original image). */
const SPACES: { id: SpaceId; photo: PhotoKey; aspect: string; position?: string }[] = [
  { id: "facade", photo: "spaceFacade", aspect: "aspect-[2/3]", position: "50% 55%" },
  { id: "pool", photo: "spacePool", aspect: "aspect-[5/4]" },
  { id: "living", photo: "spaceLiving", aspect: "aspect-[2/3]", position: "50% 60%" },
  { id: "suite", photo: "spaceSuite", aspect: "aspect-square" },
  { id: "arches", photo: "spaceArches", aspect: "aspect-[3/4]" },
];

/**
 * Cinematic gallery of luxury interiors and architecture.
 * Desktop (fine pointer, motion allowed): the section pins and the gallery travels horizontally with scroll.
 * Touch / reduced motion: a native, swipeable scroll-snap row.
 */
export default function Spaces() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      viewport.dataset.pinned = "true";
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      // Subtle counter-parallax on each photograph while travelling
      const imgs = gsap.utils.toArray<HTMLElement>("[data-space-img]", track);
      imgs.forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: 6 },
          {
            xPercent: -6,
            ease: "none",
            scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          },
        );
      });
      return () => {
        delete viewport.dataset.pinned;
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="spaces"
      aria-labelledby="spaces-title"
      className="section-divider relative overflow-hidden bg-[linear-gradient(180deg,var(--color-obsidian)_0%,var(--color-navy-deep)_38%,var(--color-navy)_100%)]"
    >
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-gold/[0.07] blur-[140px]" />

      <div className="flex min-h-[100svh] flex-col justify-center py-[clamp(5rem,10vw,8rem)] lg:pb-[clamp(2rem,5vh,4rem)] lg:pt-[clamp(6rem,13vh,8.5rem)]">
        <div className="container-luxe grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading id="spaces-title" eyebrow={t.spaces.eyebrow} title={t.spaces.title} emphasis={t.spaces.titleEmphasis} className="lg:col-span-7" />
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="max-w-md border-l border-gold/50 pl-5 text-[0.95rem] leading-relaxed text-ivory/65">{t.spaces.intro}</p>
          </Reveal>
        </div>

        <div
          ref={viewportRef}
          className="mt-[clamp(2.5rem,6vh,4.5rem)] overflow-x-auto overscroll-x-contain [scrollbar-width:none] data-[pinned=true]:overflow-visible [&::-webkit-scrollbar]:hidden"
          tabIndex={0}
          aria-label={t.spaces.eyebrow}
        >
          <ul
            ref={trackRef}
            className="flex w-max snap-x snap-mandatory gap-[clamp(1rem,2vw,2rem)] px-[clamp(1.25rem,4vw,3.5rem)] will-change-transform"
          >
            {SPACES.map((s, i) => {
              const item = t.spaces.items[s.id];
              return (
                <li key={s.id} className="snap-start">
                  <figure className="group relative">
                    <div className={`relative h-[min(58svh,34rem)] overflow-hidden bg-navy lg:h-[min(60vh,40rem)] ${s.aspect}`}>
                      <div data-space-img className="absolute inset-y-0 -left-[8%] w-[116%]">
                        <div className="absolute inset-0 transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
                          <Photo
                            photo={s.photo}
                            alt={item.alt}
                            sizes="(min-width: 1024px) 40vw, 80vw"
                            className="saturate-[0.9] transition-[filter] duration-1000 group-hover:saturate-100"
                            position={s.position}
                          />
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/5 to-transparent" />
                      <span aria-hidden className="pointer-events-none absolute inset-3 border border-gold/0 transition-colors duration-700 group-hover:border-gold/35 md:inset-4" />
                      <span aria-hidden className="display absolute right-5 top-4 text-[clamp(1.6rem,2.4vw,2.2rem)] text-ivory/70">
                        0{i + 1}
                      </span>
                    </div>
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                      <p className="text-[0.6rem] uppercase tracking-[0.32em] text-gold-light">{item.meta}</p>
                      <p className="display mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] text-ivory">{item.title}</p>
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="container-luxe mt-8 hidden items-center gap-6 lg:flex" aria-hidden>
          <span className="text-[0.62rem] tracking-[0.3em] text-ivory/45">01</span>
          <span className="relative h-px flex-1 overflow-hidden bg-ivory/10">
            <span ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-gold-deep via-gold to-gold-light" />
          </span>
          <span className="text-[0.62rem] tracking-[0.3em] text-ivory/45">0{SPACES.length}</span>
        </div>
      </div>
    </section>
  );
}
