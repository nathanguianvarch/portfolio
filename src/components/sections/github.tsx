import { ArrowUpRight } from "lucide-react";
import { getGithubSnapshot } from "@/lib/github";
import { GithubIcon } from "@/components/brand-icons";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";

/**
 * Server Component: the numbers are read from the GitHub API at build and
 * every six hours after, never hand-written. If the API can't be reached the
 * whole section is omitted rather than showing stale or invented figures.
 */
export async function Github() {
  const data = await getGithubSnapshot();
  if (!data) return null;

  // Anything under 2% becomes noise in the bar; fold it into "Other".
  const major = data.languages.filter((l) => l.share >= 0.02);
  const otherShare = 1 - major.reduce((sum, l) => sum + l.share, 0);

  return (
    <section id="github" className="px-6 py-28 sm:py-36">
      <div className="mx-auto w-full max-w-4xl">
        <SectionHeading
          label="Open source"
          title="What I actually write."
          intro={
            <p className="text-ink-muted text-lg">
              Measured from every public repository on my GitHub, not from a
              list I picked. Refreshed automatically.
            </p>
          }
        />

        <Reveal className="mt-14 sm:mt-16">
          <div className="bg-surface flex flex-col gap-7 rounded-[28px] p-6 sm:p-9">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex gap-8">
                <Stat value={String(data.repoCount)} label="public repos" />
                <Stat
                  value={`${Math.round(data.totalBytes / 1000)}K`}
                  label="bytes of code"
                />
                <Stat
                  value={`${Math.round(data.languages[0].share * 100)}%`}
                  label={data.languages[0].name}
                />
              </div>

              <a
                href={data.profileUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="text-ink group inline-flex items-center gap-2 text-[14px] font-semibold"
              >
                <GithubIcon className="size-4" />@{data.user}
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>

            {/* Language split, as one continuous bar. */}
            <div>
              <div className="bg-bg-subtle flex h-3 w-full overflow-hidden rounded-full">
                {major.map((language, i) => (
                  <span
                    key={language.name}
                    className="block h-full"
                    style={{
                      width: `${language.share * 100}%`,
                      // Monochrome ramp: each slice a step lighter than the last.
                      backgroundColor: `color-mix(in oklab, var(--ink) ${
                        92 - i * 13
                      }%, transparent)`,
                    }}
                  />
                ))}
              </div>

              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {major.map((language, i) => (
                  <li
                    key={language.name}
                    className="flex items-center gap-2 text-[13px]"
                  >
                    <span
                      className="size-2.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor: `color-mix(in oklab, var(--ink) ${
                          92 - i * 13
                        }%, transparent)`,
                      }}
                    />
                    <span className="font-medium">{language.name}</span>
                    <span className="text-ink-faint">
                      {Math.round(language.share * 100)}%
                    </span>
                  </li>
                ))}
                {otherShare > 0.005 ? (
                  <li className="text-ink-faint text-[13px]">
                    Other {Math.round(otherShare * 100)}%
                  </li>
                ) : null}
              </ul>
            </div>

            <div className="bg-bg-subtle h-px w-full" />

            <div>
              <p className="text-ink-muted mb-3 text-[13px] font-medium">
                Most recently pushed
              </p>
              <ul className="flex flex-col gap-1">
                {data.recent.map((repo) => (
                  <li key={repo.name}>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="hover:bg-bg-subtle group -mx-2 flex items-baseline gap-3 rounded-[14px] px-2 py-2 transition-colors"
                    >
                      <span className="text-[15px] font-semibold">{repo.name}</span>
                      {repo.language ? (
                        <span className="text-ink-faint text-[12px]">
                          {repo.language}
                        </span>
                      ) : null}
                      <span className="text-ink-faint ml-auto text-[12px] tabular-nums">
                        {new Intl.DateTimeFormat("en-GB", {
                          month: "short",
                          year: "numeric",
                        }).format(new Date(repo.pushedAt))}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[clamp(1.8rem,4vw,2.6rem)] leading-none font-bold tracking-tight">
        {value}
      </span>
      <span className="text-ink-muted mt-1 text-[12px] font-medium">{label}</span>
    </div>
  );
}
