import type { Metadata } from "next";
import { NewYearCard } from "./NewYearCard";

interface PageProps {
  searchParams: Promise<{
    for?: string;
    from?: string;
    v?: string;
    lang?: string;
    q?: string;
  }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const recipient = params.for?.trim();
  const sender = params.from?.trim() || "Alex Seif";
  const title = recipient ? `Happy 2027, ${recipient}` : "Happy 2027";
  const description = recipient
    ? `A New Year note for ${recipient} from ${sender}.`
    : `Wishing you a good, calm 2027 from ${sender}.`;

  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${sender}`,
      description,
      url: "https://alexseif.com/2027",
      images: [
        {
          url: "/ny-2027-lighthouse.jpg",
          width: 1344,
          height: 756,
          alt: `Happy 2027 from ${sender}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${sender}`,
      description,
      images: ["/ny-2027-lighthouse.jpg"],
    },
  };
}

export default async function NewYear2027Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const initialName = params.for?.trim() || "";
  const initialFrom = params.from?.trim() || "";
  const initialMode = params.v === "friend" ? "friend" : "warm";
  const isArName = /[\u0600-\u06FF]/.test(initialName);
  const initialLang =
    params.lang === "ar" || (params.lang !== "en" && isArName) ? "ar" : "en";
  const rawQ = params.q !== undefined ? Number(params.q) : 0;
  const initialQuoteIdx = Number.isInteger(rawQ) && rawQ >= 0 && rawQ <= 2 ? rawQ : 0;

  return (
    <NewYearCard
      initialName={initialName}
      initialFrom={initialFrom}
      initialMode={initialMode}
      initialLang={initialLang}
      initialQuoteIdx={initialQuoteIdx}
    />
  );
}
