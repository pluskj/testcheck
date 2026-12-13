import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { VIRAL_TESTS, getTestBySlug, SITE_URL } from "@/lib/tests";
import { TestRunner } from "@/components/TestRunner";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return VIRAL_TESTS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const test = getTestBySlug(slug);
  if (!test) return {};
  return {
    title: test.title,
    description: test.subtitle,
    alternates: { canonical: `${SITE_URL}/test/${slug}/` },
  };
}

export default async function TestPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const test = getTestBySlug(slug);
  if (!test) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-violet-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        테스트 목록으로
      </Link>

      <header className="space-y-1">
        <span className="text-xs font-bold text-violet-600">{test.tag}</span>
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">{test.title}</h1>
        <p className="text-sm text-slate-500">{test.subtitle}</p>
      </header>

      <TestRunner test={test} />
      <AdSlot slotName={`test-detail-${slug}`} />
    </div>
  );
}
