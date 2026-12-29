import type { ReactNode } from "react";
import type { Photo as PhotoData } from "@/data/images";
import { Photo } from "./photo";

const tones = { pale: "bg-pale", pine: "on-dark bg-pine text-white", mint: "bg-mint" };

export function StatusPage({ code, title, text, tone, photo, children }: { code: string; title: string; text: string; tone: keyof typeof tones; photo: PhotoData; children: ReactNode }) {
  return (
    <div className="shell py-6 lg:py-10">
      <div className={`grid min-h-[min(44rem,75vh)] overflow-hidden rounded-2xl lg:grid-cols-2 ${tones[tone]}`}>
        <div className="flex flex-col items-start justify-between gap-12 p-7 sm:p-12">
          <p className="text-[clamp(4.5rem,13vw,11rem)] font-semibold leading-[0.85] tracking-[-0.06em]">{code}</p>
          <div>
            <h1 className="heading">{title}</h1>
            <p className="lead mb-7 mt-3">{text}</p>
            {children}
          </div>
        </div>
        <div className="relative min-h-64"><Photo photo={photo} sizes="(min-width: 1024px) 50vw, 100vw" /></div>
      </div>
    </div>
  );
}
