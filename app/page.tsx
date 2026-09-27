import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* HEADER */}
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Image
            src="/logo2.png"
            alt="MaconManager"
            width={210}
            height={70}
            priority
            className="h-auto w-[180px] md:w-[210px]"
          />

          <a
            href="https://app.maconmanager.com"
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Accedi
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="overflow-hidden bg-gradient-to-br from-red-600 via-red-600 to-red-800 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <span className="mb-5 inline-block rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
              Gestione tornei semplice e completa
            </span>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">
              Gestisci il tuo torneo.
              <br />
              Tutto da un unico posto.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-red-50 md:text-xl">
              Organizza squadre, gironi, calendari, risultati e classifiche
              con una piattaforma pensata per rendere ogni torneo più semplice
              da gestire.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="https://app.maconmanager.com"
                className="rounded-xl bg-white px-6 py-4 text-center font-bold text-red-600 transition hover:bg-red-50"
              >
                Accedi a MaconManager
              </a>

              <a
                href="#funzionalita"
                className="rounded-xl border border-white/40 px-6 py-4 text-center font-bold text-white transition hover:bg-white/10"
              >
                Scopri le funzionalità
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/10 p-7 shadow-2xl backdrop-blur-md">
            <div className="rounded-2xl bg-white p-6 text-slate-900">
              <p className="text-sm font-semibold uppercase tracking-wider text-red-600">
                MaconManager
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                Il torneo sotto controllo
              </h2>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  "Squadre",
                  "Gironi",
                  "Calendari",
                  "Risultati",
                  "Classifiche",
                  "Organizzazione",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-red-100 bg-red-50 p-4 font-semibold text-red-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FUNZIONALITÀ */}
      <section id="funzionalita" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-widest text-red-600">
              Funzionalità
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Tutto quello che serve per organizzare un torneo
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              Un ambiente unico per gestire ogni fase dell&apos;organizzazione,
              dall&apos;iscrizione delle squadre fino ai risultati finali.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Gestione squadre",
                text: "Organizza partecipanti, squadre e informazioni del torneo in modo ordinato.",
              },
              {
                title: "Gironi",
                text: "Crea e gestisci facilmente gironi e strutture della competizione.",
              },
              {
                title: "Calendari",
                text: "Gestisci incontri, date, orari e campi da un'unica interfaccia.",
              },
              {
                title: "Risultati",
                text: "Inserisci e aggiorna rapidamente i risultati delle partite.",
              },
              {
                title: "Classifiche",
                text: "Mantieni sempre aggiornate classifiche e andamento del torneo.",
              },
              {
                title: "Controllo centralizzato",
                text: "Tutte le informazioni del torneo disponibili in un unico sistema.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-xl font-bold text-red-600">
                  ✓
                </div>

                <h3 className="text-xl font-bold">{feature.title}</h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VANTAGGI */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-semibold uppercase tracking-widest text-red-600">
                Semplice da usare
              </p>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Più tempo per il torneo.
                <br />
                Meno tempo per la gestione.
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                MaconManager nasce per semplificare il lavoro di chi organizza
                tornei e manifestazioni sportive, eliminando fogli sparsi,
                calcoli manuali e informazioni difficili da aggiornare.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Accessibile online",
                "Responsive",
                "Gestione centralizzata",
                "Aggiornamenti immediati",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-white p-6 shadow-sm"
                >
                  <div className="text-lg font-bold text-red-600">✓</div>
                  <div className="mt-3 font-semibold">{item}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-red-600 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Pronto a gestire il tuo torneo con MaconManager?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-red-50">
            Accedi alla piattaforma e gestisci tutte le attività del tuo torneo
            da un unico ambiente.
          </p>

          <a
            href="https://app.maconmanager.com"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-red-600 transition hover:bg-red-50"
          >
            Vai alla piattaforma
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-lg font-bold text-white">MaconManager</div>
            <p className="mt-2 text-sm text-slate-400">
              Piattaforma per la gestione dei tornei.
            </p>
          </div>

          <div className="text-sm text-slate-400">
            © {new Date().getFullYear()} MaconManager. Tutti i diritti riservati.
          </div>
        </div>
      </footer>

    </main>
  );
}