import { useState } from "react";
import Badge from "./components/Badge";
import { LOGO_SIZE, LOGO_SRC, topics, type Topic } from "./links";

function linkProps(url: string) {
  const ready = url && url !== "#";
  return ready
    ? { href: url, target: "_blank", rel: "noopener noreferrer" }
    : { href: "#", onClick: (e: React.MouseEvent) => e.preventDefault() };
}

function FolderIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M20 6h-8l-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2Zm-5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm4 8h-8v-1c0-1.33 2.67-2 4-2s4 .67 4 2v1Z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function LogoHero() {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className="relative mx-auto w-full max-w-3xl"
      style={{ aspectRatio: `${LOGO_SIZE.width} / ${LOGO_SIZE.height}` }}
    >
      {!failed ? (
        <img
          src={LOGO_SRC}
          alt="Código Consciente"
          className="absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_0_40px_rgba(34,211,238,0.35)]"
          draggable={false}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-[12%] text-center">
          <p className="text-4xl font-black italic text-white sm:text-6xl">CÓDIGO</p>
          <p className="neon-text text-4xl font-black italic text-cyan-300 sm:text-6xl">CONSCIENTE</p>
          <p className="mt-4 max-w-xs text-xs text-cyan-200/60">
            Adicione a imagem em <code>public/images/codigo-consciente.png</code>
          </p>
        </div>
      )}

      {topics.map((t) => (
        <a
          key={t.id}
          {...linkProps(t.url)}
          className="hotspot"
          style={
            {
              left: `${t.hotspot.left}%`,
              top: `${t.hotspot.top}%`,
              width: `${t.hotspot.size}%`,
              "--accent": t.accent,
            } as React.CSSProperties
          }
          aria-label={`${t.number} - ${t.title}`}
        >
          <span className="tip">
            {t.number} - {t.title}
          </span>
        </a>
      ))}
    </div>
  );
}

function ListRow({ topic }: { topic: Topic }) {
  return (
    <li
      className="list-row group border-t border-cyan-400/20 first:border-t-0"
      style={{ "--accent": topic.accent } as React.CSSProperties}
    >
      <div className="flex flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:gap-5 sm:px-6">
        <div className="flex items-center gap-4 sm:flex-1">
          <FolderIcon className="hidden h-6 w-6 shrink-0 text-cyan-200/80 sm:block" />
          <div
            className="shrink-0 rounded-full p-[3px] transition-transform duration-300 group-hover:scale-110"
            style={{ boxShadow: `0 0 0 2px ${topic.accent}, 0 0 22px ${topic.accent}88` }}
          >
            <Badge topic={topic} size={64} />
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-white sm:text-xl">
              {topic.number} - {topic.title}
            </h3>
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: topic.accent }}>
              {topic.project}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-sky-100/70">{topic.description}</p>
          </div>
        </div>

        <a
          {...linkProps(topic.url)}
          className="inline-flex shrink-0 items-center justify-center gap-2 self-stretch rounded-xl border px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:brightness-125 focus-visible:outline-2 sm:self-auto"
          style={{
            borderColor: topic.accent,
            background: `linear-gradient(135deg, ${topic.accent}33, #0b1d46)`,
            boxShadow: `0 0 18px ${topic.accent}55`,
          }}
        >
          Acessar
          <ArrowIcon />
        </a>
      </div>
    </li>
  );
}

export default function App() {
  return (
    <div className="circuit-bg min-h-screen">
      {/* HERO */}
      <header className="px-4 pt-8 pb-6 sm:pt-12">
        <p className="mb-2 text-center text-xs font-bold uppercase tracking-[0.35em] text-cyan-300/80">
          Projetos Práticos de Informática
        </p>
        <h1 className="neon-text mx-auto max-w-3xl text-center text-3xl font-black text-white sm:text-5xl">
          Conectados com <span className="text-cyan-300">Responsabilidade</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-base text-sky-100/80 sm:text-lg">
          Aprender, Criar e Transformar!
        </p>

        <div className="float-slow mt-6">
          <LogoHero />
        </div>
        <p className="mt-2 text-center text-sm text-cyan-200/70">
          👆 Clique nos emblemas do logo ou use a lista abaixo
        </p>
      </header>

      <main className="mx-auto max-w-4xl space-y-14 px-4 pb-16">
        {/* INTRO */}
        <section className="panel rounded-3xl p-6 sm:p-10">
          <h2 className="text-2xl font-extrabold text-cyan-300 sm:text-3xl">
            Bem-vindo ao nosso espaço de inovação e conhecimento!
          </h2>
          <div className="mt-4 space-y-4 leading-relaxed text-sky-100/80">
            <p>
              A tecnologia faz parte do nosso dia a dia e está cada vez mais presente na maneira como
              aprendemos, nos comunicamos e nos relacionamos com o mundo. Mas você já parou para pensar
              como podemos utilizá-la de forma <strong className="text-white">consciente, segura, criativa e responsável</strong>?
            </p>
            <p>
              O projeto <strong className="text-white">Código Consciente</strong> nasceu com o propósito
              de transformar o conhecimento em experiências práticas, incentivando os estudantes a
              explorar as possibilidades da informática e desenvolver soluções digitais para situações
              reais do cotidiano.
            </p>
            <p>
              Por meio de atividades interativas, pesquisas, jogos, apresentações, e-books e ferramentas
              digitais, os alunos assumem o papel de protagonistas da aprendizagem, colocando em prática
              seus conhecimentos, estimulando a criatividade, o pensamento crítico, a colaboração e a
              cidadania digital.
            </p>
          </div>
        </section>

        {/* LIST BOX */}
        <section id="projetos">
          <div className="mb-5 text-center">
            <h2 className="neon-text text-2xl font-extrabold text-white sm:text-3xl">
              Conheça os projetos desenvolvidos
            </h2>
            <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-cyan-300" />
          </div>

          <ul className="panel overflow-hidden rounded-3xl">
            {topics.map((t) => (
              <ListRow key={t.id} topic={t} />
            ))}
          </ul>

          <div className="mt-6 flex gap-4 rounded-2xl border border-yellow-300/40 bg-yellow-300/5 p-5">
            <span className="text-2xl" aria-hidden>⚠️</span>
            <p className="text-sm leading-relaxed text-yellow-50/90">
              <strong className="text-yellow-200">Atenção:</strong> em cada um dos projetos consta um{" "}
              <strong>Raio-X Digital</strong> — uma investigação sobre os hábitos tecnológicos dos
              estudantes, utilizando pesquisas, questionários e gráficos para compreender como usamos a
              tecnologia.
            </p>
          </div>
        </section>

        {/* MISSION */}
        <section className="panel rounded-3xl p-6 text-center sm:p-10">
          <h2 className="text-2xl font-extrabold text-cyan-300 sm:text-3xl">Nossa missão</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-sky-100/80">
            Mais do que aprender a utilizar computadores e ferramentas digitais, queremos formar
            estudantes capazes de pensar, criar, investigar, solucionar problemas e utilizar a
            tecnologia com <strong className="text-white">ética, consciência e responsabilidade</strong>.
            Aqui, o conhecimento ganha vida por meio da prática, da criatividade e do trabalho em equipe!
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {["Tecnologia para aprender.", "Conhecimento para transformar.", "Responsabilidade para conectar!"].map(
              (s) => (
                <div
                  key={s}
                  className="rounded-xl border border-cyan-400/30 bg-blue-950/50 px-4 py-4 text-sm font-bold text-cyan-100"
                >
                  {s}
                </div>
              )
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-cyan-400/20 py-6 text-center text-sm text-sky-200/50">
        © 2026 Código Consciente — Conectados com Responsabilidade
      </footer>
    </div>
  );
}
