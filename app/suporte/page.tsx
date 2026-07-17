import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Suporte",
  description: "Suporte oficial do aplicativo Gestor de Aulas Personal para macOS.",
};

const whatsapp = "https://api.whatsapp.com/send/?phone=5521978834110&text=Ol%C3%A1%2C%20preciso%20de%20ajuda%20com%20o%20Gestor%20de%20Aulas%20Personal.&type=phone_number&app_absent=0";

export default function SupportPage() {
  return (
    <main className="document-shell">
      <Link className="back-link" href="/">← Voltar à central</Link>
      <header className="document-header">
        <p className="eyebrow">Atendimento oficial</p>
        <h1>Suporte</h1>
        <p className="updated">Gestor de Aulas Personal para macOS</p>
      </header>

      <article className="document-content">
        <section>
          <h2>Como podemos ajudar?</h2>
          <p>
            Atendemos dúvidas sobre instalação pela Mac App Store, uso do aplicativo,
            backup, restauração e validação da compra.
          </p>
          <div className="support-actions">
            <a className="button" href={whatsapp} target="_blank" rel="noreferrer">Falar pelo WhatsApp</a>
            <a className="button secondary" href="https://daytraining.com.br/" target="_blank" rel="noreferrer">Visitar Day Training</a>
          </div>
        </section>

        <section>
          <h2>Antes de pedir ajuda</h2>
          <ul>
            <li>Confirme se o macOS está atualizado.</li>
            <li>Instale ou reinstale o aplicativo diretamente pela Mac App Store.</li>
            <li>Tenha em mãos a versão do aplicativo e uma descrição do problema.</li>
            <li>Não envie backups nem dados reais de alunos sem orientação expressa.</li>
          </ul>
        </section>

        <section>
          <h2>Backup e restauração</h2>
          <p>
            Faça backups periódicos e mantenha ao menos uma cópia em local seguro. Antes
            de restaurar uma cópia antiga, exporte um backup do estado atual para evitar
            perda acidental de informações.
          </p>
        </section>

        <section>
          <h2>Compra e licença</h2>
          <p>
            O aplicativo é vendido por compra única, sem assinatura. Caso a compra não
            seja reconhecida, abra a Mac App Store com o mesmo Apple ID utilizado na
            aquisição e reinstale o aplicativo pela seção de compras.
          </p>
        </section>

        <section>
          <h2>Privacidade</h2>
          <p>
            Consulte a <Link href="/privacidade">Política de Privacidade</Link> para saber
            como os dados permanecem armazenados localmente no Mac.
          </p>
        </section>
      </article>
    </main>
  );
}
