import { profile } from "@/lib/portfolio-data";
import { Rich, SectionTitle } from "./Blocks";

/** 마지막 쪽 — 여기까지 온 길, 배운 것 */
export default function Closing() {
  return (
    <article id="closing" className="scroll-mt-28 space-y-12 border-t-[1.5px] border-(--pf-ink) pt-10">
      <section className="space-y-4">
        <SectionTitle>여기까지 온 길과 앞으로</SectionTitle>
        <p className="leading-[1.7] text-(--pf-body) break-keep">
          <Rich text={profile.path} />
        </p>
      </section>

      <section className="space-y-1">
        <SectionTitle>배운 것</SectionTitle>
        <dl>
          {profile.principles.map((p) => (
            <div
              key={p.name}
              className="flex flex-col gap-x-4 gap-y-0.5 border-b border-(--pf-line) py-3 text-sm leading-relaxed sm:flex-row"
            >
              <dt className="shrink-0 font-bold text-(--pf-ink) sm:w-52">{p.name}</dt>
              <dd className="text-(--pf-body) break-keep">{p.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-t-[1.5px] border-(--pf-ink) pt-6">
        <p className="text-2xl font-bold tracking-tight text-(--pf-ink)">감사합니다.</p>
        <p className="text-sm text-(--pf-ink)">
          {profile.links
            .filter((l) => l.label !== "LinkedIn")
            .map((l) => l.text)
            .join(" | ")}
        </p>
      </footer>
    </article>
  );
}
