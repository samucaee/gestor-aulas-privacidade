import Link from "next/link";

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">GA</span>
          <span>Gestor de Aulas Personal</span>
        </Link>
      </header>

      <section className="hero">
        <p className="eyebrow">Central de confiança</p>
        <h1>Privacidade clara.<br />Suporte humano.</h1>
        <p className="lead">
          Informações oficiais sobre o tratamento de dados e os canais de
          atendimento do Gestor de Aulas Personal (macOS) e do Aulas em Dia (iPhone).
        </p>
      </section>

      <section className="card-grid" aria-label="Informações legais e suporte">
        <Link className="feature-card" href="/privacidade">
          <span className="card-number">01</span>
          <div>
            <h2>Política de Privacidade</h2>
            <p>Saiba onde os dados ficam armazenados e como o aplicativo protege sua rotina.</p>
            <span className="card-link">Ler política <b aria-hidden="true">→</b></span>
          </div>
        </Link>

        <Link className="feature-card" href="/aulas-em-dia/privacidade">
          <span className="card-number">02</span>
          <div>
            <h2>Privacidade — Aulas em Dia</h2>
            <p>Política do aplicativo para iPhone: nada sai do aparelho.</p>
            <span className="card-link">Ler política <b aria-hidden="true">→</b></span>
          </div>
        </Link>

        <Link className="feature-card accent" href="/suporte">
          <span className="card-number">03</span>
          <div>
            <h2>Suporte</h2>
            <p>Encontre orientações de uso, backup, restauração e atendimento.</p>
            <span className="card-link">Acessar suporte <b aria-hidden="true">→</b></span>
          </div>
        </Link>
      </section>

      <footer>
        <span>© 2026 Dayanne Rangel do Valle</span>
        <span>Gestor de Aulas Personal</span>
      </footer>
    </main>
  );
}
