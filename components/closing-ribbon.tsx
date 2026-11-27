import Image from "next/image";
import { moments } from "@/lib/moments";

export function ClosingRibbon() {
  return (
    <section
      className="overflow-hidden border-b border-line bg-paper pt-8"
      aria-label="Closings"
    >
      <div className="marquee">
        <ul className="marquee-track items-stretch">
          {[0, 1].map((copy) =>
            moments.map((moment) => (
              <li
                key={`${copy}-${moment.src}`}
                className={`mr-3 h-56 w-40 shrink-0 overflow-hidden sm:h-72 sm:w-52 ${copy === 1 ? "marquee-clone" : ""}`}
                aria-hidden={copy === 1 || undefined}
              >
                <Image
                  src={moment.src}
                  alt={copy === 1 ? "" : moment.alt}
                  width={768}
                  height={1024}
                  className="h-full w-full object-cover"
                />
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}
