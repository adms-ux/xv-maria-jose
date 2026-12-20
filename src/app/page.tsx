export default function Home() {
  return (
    <div className="flex min-h-dvh w-full justify-center bg-champagne">
      <main className="flex min-h-dvh w-full max-w-[430px] flex-col items-center justify-center bg-ivory px-6 text-center shadow-[0_24px_60px_rgba(35,29,24,0.08)]">
        <h1 className="font-display text-5xl font-normal tracking-tight text-ebony">
          María José
        </h1>
        <p className="mt-2 font-display text-2xl italic text-stone">
          Mis XV Años
        </p>
        <p className="mt-4 font-sans text-xs tracking-[0.14em] uppercase text-stone">
          16 de Enero, 2027 · San Mateo Ayecac, Tlaxcala
        </p>
      </main>
    </div>
  );
}
