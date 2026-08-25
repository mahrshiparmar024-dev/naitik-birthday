import Link from 'next/link'
 
export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F2F0EB] flex flex-col items-center justify-center text-center p-6 space-y-4">
      <h2 className="font-serif-custom text-4xl text-white">404 — Scene Not Found</h2>
      <p className="text-sm text-neutral-400 font-mono">This page does not exist in the archive.</p>
      <Link href="/" className="text-xs font-mono text-[#C99A5B] hover:underline uppercase tracking-widest pt-4">
        Return to Entry →
      </Link>
    </div>
  )
}
