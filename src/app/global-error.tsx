"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0A0A0A] text-[#F2F0EB] min-h-screen flex flex-col items-center justify-center text-center p-6 space-y-4">
        <h2 className="font-serif-custom text-3xl text-white">Application Error</h2>
        <p className="text-sm text-neutral-400 font-mono">
          {error?.message || "A global application error occurred."}
        </p>
        <button
          onClick={() => reset()}
          className="px-4 py-2 bg-[#181818] border border-white/10 rounded text-xs font-mono text-[#C99A5B] hover:bg-neutral-800 transition-colors uppercase tracking-widest cursor-pointer"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
