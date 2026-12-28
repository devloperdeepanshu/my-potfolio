import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function NotFoundPage() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center px-6 pt-28 pb-20">
      <div className="max-w-lg text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">Error 404</p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-zinc-50 sm:text-5xl">
          Page not found.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400">
          The page or project case study you are looking for doesn&apos;t exist or may have been
          moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#d5ff56]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Portfolio</span>
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;
