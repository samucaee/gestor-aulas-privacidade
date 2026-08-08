import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  // absolute para escapar do template do layout, que acrescenta
  // "— Gestor de Aulas Personal". Numa política que o revisor da App Store abre,
  // o nome do outro produto no título é exatamente a confusão a evitar.
  title: { absolute: "Política de Privacidade — Aulas em Dia" },
  description:
    "Política de privacidade do aplicativo Aulas em Dia para iPhone: nenhum dado sai do aparelho.",
};

export default function AulasEmDiaPrivacyPage() {
  return (
    <main className="document-shell">
      <Link className="back-link" href="/">← Voltar à central</Link>
      <header className="document-header">
        <p className="eyebrow">Documento oficial · Aulas em Dia (iPhone)</p>
        <h1>Política de Privacidade</h1>
        <p className="updated">Última atualização: 8 de agosto de 2026</p>
      </header>

      <article className="document-content">
        <p className="notice">
          O Aulas em Dia não coleta, não transmite e não armazena nenhum dado seu fora do
          seu iPhone. Não há cadastro, não há login, não há servidor. Tudo o que você
          digita fica apenas no aparelho.
        </p>

        <section>
          <h2>1. Responsável pelo aplicativo</h2>
          <p>
            O Aulas em Dia é disponibilizado por Dayanne Rangel do Valle, responsável por
            esta política e pelos canais oficiais de suporte.
          </p>
        </section>

        <section>
          <h2>2. Que dados o app guarda</h2>
          <p>
            Você é quem insere as informações, e todas ficam exclusivamente no
            armazenamento local do seu iPhone:
          </p>
          <ul>
            <li>Seu nome, usado nas saudações e na assinatura das mensagens</li>
            <li>Nome, telefone, academia e observações dos alunos que você cadastra</li>
            <li>Agendas lançadas, valores das aulas, pagamentos, descontos e isenções</li>
            <li>Sua chave PIX, se você optar por preenchê-la</li>
            <li>Preferências de aparência: tema, cores e o modo de ocultar valores</li>
          </ul>
          <p>O desenvolvedor não tem acesso a nenhuma dessas informações.</p>
        </section>

        <section>
          <h2>3. Dados não coletados</h2>
          <p>O aplicativo não:</p>
          <ul>
            <li>envia dados para nenhum servidor;</li>
            <li>usa analytics, rastreadores, SDKs de publicidade ou identificadores de anúncio;</li>
            <li>acessa sua agenda de contatos, fotos, localização, microfone ou câmera;</li>
            <li>exige criação de conta;</li>
            <li>compartilha ou vende dados a terceiros — não há dados a compartilhar.</li>
          </ul>
        </section>

        <section>
          <h2>4. Face ID</h2>
          <p>
            O bloqueio por Face ID é opcional e acontece inteiramente no aparelho, pelo
            sistema do iOS. O aplicativo recebe apenas a confirmação de que a autenticação
            foi bem-sucedida; dados biométricos nunca são acessados, lidos ou armazenados
            pelo aplicativo nem enviados a qualquer lugar.
          </p>
        </section>

        <section>
          <h2>5. Notificações</h2>
          <p>
            O lembrete semanal de cobranças é uma notificação local, agendada e exibida
            pelo próprio iPhone. Não há servidor de notificações, não há envio pela rede e
            o conteúdo do aviso é calculado no aparelho.
          </p>
        </section>

        <section>
          <h2>6. Backup, restauração e exclusão</h2>
          <p>
            O aplicativo permite gerar um arquivo de backup dos seus dados. Esse arquivo é
            criado por iniciativa sua e vai para onde você escolher na janela de
            compartilhamento do iOS — app Arquivos, iCloud Drive, AirDrop, e-mail ou
            mensagens. O aplicativo apenas entrega o arquivo ao iOS; a partir daí o destino
            e a proteção dele são regidos pelo serviço escolhido.
          </p>
          <p className="notice">
            Como não existe cópia em servidor, desinstalar o aplicativo apaga os dados para
            sempre. Gere um backup antes de desinstalar ou trocar de aparelho.
          </p>
        </section>

        <section>
          <h2>7. Cobranças pelo WhatsApp</h2>
          <p>
            Ao tocar em “Enviar” numa cobrança, o aplicativo abre o WhatsApp com a mensagem
            já escrita, para você conferir e enviar. O aplicativo não envia mensagens
            automaticamente — o envio é sempre uma ação sua —, não se conecta à API do
            WhatsApp nem a qualquer intermediário, e apenas entrega um link ao iOS. O
            tratamento da mensagem a partir daí é regido pela política de privacidade do
            WhatsApp.
          </p>
        </section>

        <section>
          <h2>8. Compra pela App Store</h2>
          <p>
            A compra e a validação da licença são processadas pela Apple. Informações de
            pagamento e da conta Apple são tratadas pela Apple conforme os termos próprios
            da App Store; a desenvolvedora não recebe dados de cartão.
          </p>
        </section>

        <section>
          <h2>9. Crianças</h2>
          <p>
            O aplicativo é uma ferramenta de trabalho para profissionais e não se dirige a
            crianças. Não há coleta de dados de qualquer pessoa, incluindo menores.
          </p>
        </section>

        <section>
          <h2>10. Seus direitos e a Lei Geral de Proteção de Dados</h2>
          <p>
            Como a desenvolvedora não coleta nem tem acesso a nenhum dado, não há o que
            solicitar, corrigir ou excluir junto a nós. O controle é seu e direto: tudo é
            editável dentro do próprio aplicativo, a exportação está disponível pelo backup
            e pela planilha em CSV, e desinstalar o aplicativo remove todos os dados do
            aparelho de forma definitiva.
          </p>
        </section>

        <section>
          <h2>11. Responsabilidade pelos cadastros</h2>
          <p>
            Ao cadastrar nomes e telefones dos seus alunos, você é o responsável por esses
            dados perante a Lei Geral de Proteção de Dados. O aplicativo é apenas a
            ferramenta em que você os organiza, do mesmo modo que uma agenda de papel — e,
            como nada sai do aparelho, o tratamento permanece inteiramente sob seu controle.
          </p>
        </section>

        <section>
          <h2>12. Alterações desta política</h2>
          <p>
            Mudanças nesta política serão publicadas nesta mesma página, com a data de
            atualização revista. Alterações relevantes serão informadas nas notas de versão
            da App Store.
          </p>
        </section>

        <section>
          <h2>13. Contato</h2>
          <p>
            Dúvidas sobre privacidade podem ser encaminhadas para{" "}
            <a href="mailto:suporte@daytraining.com.br">suporte@daytraining.com.br</a> ou
            pelos canais indicados na nossa{" "}
            <Link href="/suporte">página oficial de suporte</Link>.
          </p>
        </section>
      </article>
    </main>
  );
}
