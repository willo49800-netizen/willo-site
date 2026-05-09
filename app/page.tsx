export default function WilloSite() {
  const services = [
    {
      title: "Plomberie",
      description:
        "Installation sanitaire, recherche de fuite, débouchage, robinetterie et dépannage rapide.",
      icon: "💧",
    },
    {
      title: "Chauffage",
      description:
        "Pose de chaudières, chauffe-eau et solutions performantes pour votre confort.",
      icon: "🔥",
    },
    {
      title: "Climatisation",
      description:
        "Installation de climatisations pour un intérieur agréable toute l’année.",
      icon: "❄️",
    },
  ];

  const zones = [
    "Loire-Authion",
    "Angers",
    "Trélazé",
    "Les Ponts-de-Cé",
    "Beaufort-en-Anjou",
    "Mazé-Milon",
    "Maine-et-Loire (49)",
  ];

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 font-sans">

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-10">

            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-6">
                <span>💧🔥❄️</span>
                <span>Plomberie • Chauffage • Climatisation</span>
              </div>

              <h1 className="text-6xl font-black mb-6">
                WILL<span className="text-orange-400">'</span>O
              </h1>

              <p className="text-zinc-300 text-lg mb-8 max-w-xl">
                Plombier chauffagiste à Loire-Authion, intervention rapide sur Angers et alentours.
                Dépannage, installation et rénovation avec 15 ans d’expérience.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:willo49800@gmail.com"
                  className="bg-gradient-to-r from-orange-500 to-yellow-400 text-black font-bold px-6 py-4 rounded-2xl"
                >
                  Demander un devis gratuit
                </a>

                <a
                  href="tel:0659817987"
                  className="border border-white/20 px-6 py-4 rounded-2xl"
                >
                  Appeler maintenant
                </a>
              </div>
            </div>

            <div className="flex-1 flex justify-center">
              <img
                src="/logo.jpg"
                alt="WILL'O"
                className="w-full max-w-md rounded-3xl shadow-2xl"
              />
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-black">Nos services</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((s, i) => (
            <div key={i} className="bg-zinc-50 p-8 rounded-3xl shadow">
              <div className="text-5xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-bold mb-2">{s.title}</h3>
              <p className="text-zinc-600">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ZONES */}
      <section className="py-20 px-6 bg-zinc-900 text-white">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-black">Zones d’intervention</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {zones.map((z, i) => (
            <div key={i} className="bg-white/10 p-4 rounded-2xl text-center">
              {z}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-20 px-6 bg-white text-center">
        <h2 className="text-4xl font-black mb-6">Contact rapide</h2>

        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="tel:0659817987"
            className="bg-black text-white px-6 py-4 rounded-2xl"
          >
            Appeler
          </a>

          <a
            href="mailto:willo49800@gmail.com"
            className="bg-orange-500 text-black px-6 py-4 rounded-2xl font-bold"
          >
            Email
          </a>
        </div>
      </section>

    </div>
  );
}