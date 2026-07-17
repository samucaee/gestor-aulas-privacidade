import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Política de privacidade do aplicativo Gestor de Aulas Personal para macOS.",
};

export default function PrivacyPage() {
  return (
    <main className="document-shell">
      <Link className="back-link" href="/">← Voltar à central</Link>
      <header className="document-header">
        <p className="eyebrow">Documento oficial</p>
        <h1>Política de Privacidade</h1>
        <p className="updated">Última atualização: 17 de julho de 2026</p>
      </header>

      <article className="document-content">
        <p className="notice">
          O Gestor de Aulas Personal funciona localmente. A desenvolvedora não recebe,
          armazena, compartilha nem comercializa os dados cadastrados no aplicativo.
        </p>

        <section>
          <h2>1. Responsável pelo aplicativo</h2>
          <p>
            O Gestor de Aulas Personal é disponibilizado por Dayanne Rangel do Valle,
            responsável por esta política e pelos canais oficiais de suporte.
          </p>
        </section>

        <section>
          <h2>2. Dados inseridos pelo usuário</h2>
          <p>
            O aplicativo permite que o usuário registre informações de alunos, agenda,
            aulas, valores, cobranças, pagamentos e observações administrativas. Esses
            dados são armazenados exclusivamente no Mac em que o aplicativo é utilizado.
          </p>
        </section>

        <section>
          <h2>3. Dados não coletados</h2>
          <p>
            O aplicativo não exige cadastro ou conta, não possui publicidade, não usa
            rastreadores e não envia os registros operacionais para servidores da
            desenvolvedora. Também não vendemos ou compartilhamos dados pessoais.
          </p>
        </section>

        <section>
          <h2>4. Compra pela Mac App Store</h2>
          <p>
            A compra e a validação da licença são processadas pela Apple. Informações de
            pagamento e da conta Apple são tratadas pela Apple conforme as políticas e os
            termos próprios da Mac App Store; a desenvolvedora não recebe dados de cartão.
          </p>
        </section>

        <section>
          <h2>5. Backup, restauração e exclusão</h2>
          <p>
            O usuário controla os backups exportados pelo aplicativo e escolhe onde
            armazená-los. A exclusão dos registros, dos backups ou do próprio aplicativo
            é realizada pelo usuário. Recomendamos proteger as cópias com as medidas de
            segurança disponíveis no dispositivo e no local escolhido para armazenamento.
          </p>
        </section>

        <section>
          <h2>6. Responsabilidade pelos cadastros</h2>
          <p>
            Ao cadastrar dados de alunos ou clientes, o usuário é responsável por possuir
            base legal e adotar medidas adequadas de segurança e confidencialidade,
            observando a legislação aplicável, inclusive a Lei Geral de Proteção de Dados.
          </p>
        </section>

        <section>
          <h2>7. Segurança</h2>
          <p>
            O aplicativo adota armazenamento local e recursos de backup para reduzir a
            exposição dos dados. Nenhum sistema é totalmente imune a incidentes; por isso,
            o usuário deve manter o macOS atualizado, usar senha no dispositivo e guardar
            seus backups em local seguro.
          </p>
        </section>

        <section>
          <h2>8. Alterações desta política</h2>
          <p>
            Esta política poderá ser atualizada para refletir mudanças no aplicativo ou
            em requisitos legais. A data da revisão mais recente será sempre apresentada
            no início desta página.
          </p>
        </section>

        <section>
          <h2>9. Contato</h2>
          <p>
            Dúvidas sobre privacidade podem ser encaminhadas pelos canais indicados na
            nossa <Link href="/suporte">página oficial de suporte</Link>.
          </p>
        </section>
      </article>
    </main>
  );
}
