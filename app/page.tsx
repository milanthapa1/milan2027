export default function Home() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-10 border-b border-white/10 bg-black/80 backdrop-blur-sm">
        <nav className="flex h-20 items-center justify-center px-6">
          <span className="text-lg font-semibold tracking-[0.35em] text-white">
            milan
          </span>
        </nav>
      </header>
      <main className="flex min-h-screen w-full items-center justify-center bg-black text-white">
        <h1 className="text-[clamp(6rem,25vw,20rem)] font-black leading-none tracking-tighter">
          2027
        </h1>
      </main>
    </>
  );
}
