"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[70vh] items-center pt-24">
      <div className="page-shell py-20">
        <div className="mx-auto max-w-lg text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-300/25 bg-rose-300/[0.055] text-rose-200">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="eyebrow mt-6">Runtime error</p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Something broke on this page.
          </h1>
          <p className="mt-4 text-sm leading-6 text-muted">
            The interface hit an unexpected error. Try again, or return to the
            portfolio while I look into it.
          </p>
          {error.digest ? (
            <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted/50">
              Reference: {error.digest}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button onClick={reset}>
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Try again
            </Button>
            <ButtonLink href="/" variant="secondary">
              Back to home
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
