import { Shimmer, SectionHeadSkeleton, CardGridSkeleton } from "@/components/frontend/skeletons";

/**
 * Homepage loading state.
 *
 * WHY it exists: every public route was missing a loading.tsx, so navigating
 * anywhere left the previous page frozen on screen while the server hit Mongo
 * — indistinguishable from a dead link. This is also the fallback for any
 * child route under (public) that does not define its own.
 *
 * Shaped like the real page: full-bleed ink hero, then the services and
 * projects teasers, so nothing shifts when the content lands.
 */
export default function HomeLoading() {
  return (
    <>
      {/* Hero — EXACT HeroSlider geometry (hero-pin 100svh / 92svh mobile,
          same padding, left-aligned 4-line headline). The old skeleton was
          shorter + centred, so first load visibly jumped/flinched when the
          real hero swapped in. */}
      <section className="hero-pin relative flex items-center justify-center bg-ink pb-28 pt-24 sm:pb-32 sm:pt-28">
        <div className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-10" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(120% 180% at 85% 10%, rgba(224,27,36,.35), transparent 55%)" }}
        />
        <div className="wrap relative z-10 w-full pt-6 sm:pt-8">
          <div className="space-y-5 sm:space-y-6">
            <div className="space-y-2">
              <Shimmer onDark className="h-10 w-3/5 max-w-md rounded-xl sm:h-16" />
              <Shimmer onDark className="h-10 w-2/3 max-w-lg rounded-xl sm:h-16" />
              <Shimmer onDark className="h-10 w-3/5 max-w-md rounded-xl sm:h-16" />
              <Shimmer onDark className="h-10 w-1/2 max-w-sm rounded-xl sm:h-16" />
            </div>
            <div className="w-full max-w-2xl space-y-2">
              <Shimmer onDark className="h-3.5 w-full rounded-md" />
              <Shimmer onDark className="h-3.5 w-3/4 rounded-md" />
            </div>
            <div className="flex flex-wrap gap-3 pt-2 sm:gap-4">
              <Shimmer onDark className="h-12 w-52 rounded-full" />
              <Shimmer onDark className="h-12 w-44 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Core services — inside the same page-body sheet overlap as the real
          page, with the expanding-grid geometry (desktop: 4 equal flex
          cards h-[520px]; mobile: stacked accordion, first open). The old
          CardGrid skeleton was a different height/shape entirely. */}
      <div className="page-body -mt-6 overflow-clip rounded-t-[1.5rem] sm:-mt-8 sm:rounded-t-[2rem]">
      <section className="section-y blueprint-grid bg-paper-soft">
        <div className="wrap">
          <div className="mb-8 flex flex-col gap-5 sm:mb-10 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <Shimmer className="h-3 w-44 rounded-full" />
              <Shimmer className="h-9 w-72 max-w-full rounded-xl sm:h-11" />
              <Shimmer className="h-9 w-56 max-w-full rounded-xl sm:h-11" />
            </div>
            <Shimmer className="h-11 w-44 shrink-0 rounded-full" />
          </div>
          <div className="hidden lg:flex lg:items-stretch lg:gap-3" aria-hidden>
            {Array.from({ length: 4 }).map((_, i) => (
              <Shimmer key={i} className="h-[520px] min-w-0 flex-1 rounded-2xl" />
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:gap-4 lg:hidden" aria-hidden>
            {Array.from({ length: 4 }).map((_, i) => (
              <Shimmer key={i} className={`rounded-3xl ${i === 0 ? "h-80 sm:h-96" : "h-52 sm:h-60"}`} />
            ))}
          </div>
        </div>
      </section>
      </div>

      {/* Projects teaser */}
      <section className="section-y bg-white">
        <div className="wrap space-y-8">
          <SectionHeadSkeleton />
          <CardGridSkeleton count={3} />
        </div>
      </section>

      {/* Stats band */}
      <section className="section-y bg-ink">
        <div className="wrap grid grid-cols-2 gap-6 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-3 text-center">
              <Shimmer onDark className="mx-auto h-9 w-24 rounded-lg sm:h-11" />
              <Shimmer onDark className="mx-auto h-3 w-28 rounded-md" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
