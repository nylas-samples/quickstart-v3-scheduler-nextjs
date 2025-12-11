"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
const DynamicNylasScheduling = dynamic(
  () => import("@nylas/react").then((m) => m.NylasScheduling),
  { ssr: false }
);

function SchedulingContent() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");
  const clientId = process.env.NEXT_PUBLIC_NYLAS_CLIENT_ID || "Your Client ID";
  const schedulerApiUrl = (process.env.NEXT_PUBLIC_NYLAS_API_ENDPOINT || "https://api.us.nylas.com/v3").replace("/v3", "");

  return (
    <div className="border rounded-lg p-4">
      {!slug && (
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Add a <code>slug</code> query param to see the Nylas Scheduler in action.
        </p>
      )}
      {slug && (
        <DynamicNylasScheduling clientId={clientId} schedulerApiUrl={schedulerApiUrl} slug={slug} />
      )}
    </div>
  );
}

export default function SchedulingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-4xl space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-xl font-medium">Nylas Scheduler</h1>
          <nav className="flex gap-4 text-sm">
            <Link href="/">Home</Link>
            <Link href="/scheduler-editor">Scheduler Editor</Link>
          </nav>
        </header>
        <Suspense fallback={<div className="border rounded-lg p-4">Loading...</div>}>
          <SchedulingContent />
        </Suspense>
      </div>
    </div>
  );
}