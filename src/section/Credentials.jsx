import { Award, GraduationCap } from "lucide-react";
import { twMerge } from "tailwind-merge";
import { Marquee } from "../components/Marquee";
import { certificates, education } from "../constants";

const firstRow = certificates.slice(0, Math.ceil(certificates.length / 2));
const secondRow = certificates.slice(Math.ceil(certificates.length / 2));

const CertificateCard = ({ title, issuer, category }) => {
  return (
    <figure
      className={twMerge(
        "relative h-full w-72 overflow-hidden rounded-xl border p-4 border-gray-50/[.1] bg-gradient-to-r from-indigo to-storm hover:border-lavender/50 transition-colors",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-aqua">
          <Award className="size-3.5" />
          {issuer}
        </span>
        <span className="px-2 py-0.5 text-[11px] rounded-full bg-white/5 text-neutral-300 border border-white/10">
          {category}
        </span>
      </div>
      <blockquote className="mt-3 text-sm font-medium text-white text-pretty">
        {title}
      </blockquote>
    </figure>
  );
};

export default function Credentials() {
  return (
    <section className="items-start mt-25 md:mt-35 c-space">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-heading">Education &amp; Certifications</h2>
          <p className="mt-2 subtext">
            Academic background and verified courses across full-stack, cloud,
            and AI fundamentals.
          </p>
        </div>
        <div className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-gradient-to-r from-midnight to-navy">
          <GraduationCap className="size-6 text-lavender shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-white">
              {education.degree}
            </p>
            <p className="text-xs text-neutral-400">
              {education.institution} · {education.period}
            </p>
          </div>
        </div>
      </div>

      <div className="relative flex w-full flex-col items-center justify-center overflow-hidden mt-12">
        <Marquee pauseOnHover className="[--duration:25s]">
          {firstRow.map((cert) => (
            <CertificateCard
              key={`${cert.issuer}-${cert.title}`}
              {...cert}
            />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:25s]">
          {secondRow.map((cert) => (
            <CertificateCard
              key={`${cert.issuer}-${cert.title}`}
              {...cert}
            />
          ))}
        </Marquee>
        <div className="from-primary pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r" />
        <div className="from-primary pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l" />
      </div>
    </section>
  );
}
