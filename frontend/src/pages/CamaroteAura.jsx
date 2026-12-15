import CamaroteLayout from "./CamaroteLayout";

const DATES = [
  { id: "pacote", label: "Pacote", subtitle: "", sector: "Lugar livre",
    tickets: [
      { id: "aura-pacote-4d", label: "Pacote 4 Dias (07, 08, 09 e 13 de Fevereiro de 2027) · Unissex - Lote 2", price: 12578 },
      { id: "aura-pacote-7d", label: "Pacote 7 Dias (05, 06, 07, 08, 09, 10 e 13 de Fevereiro de 2027) · Unissex - Lote 2", price: 17936 },
    ] },
  { id: "aura-31-01", label: "Camarote Aura | 31/01/2027 · Domingo", subtitle: "Ensaio Técnico", sector: "Setor 02 · Lugar livre",
    tickets: [{ id: "aura-31-un", label: "Unissex | Lote 1", price: 1490 }] },
  { id: "aura-05-02", label: "Camarote Aura | 05/02/2027 · Sexta-Feira", subtitle: "Série Ouro", sector: "Setor 02 · Lugar livre",
    tickets: [{ id: "aura-05-un", label: "Unissex | Lote 2", price: 1820 }] },
  { id: "aura-06-02", label: "Camarote Aura | 06/02/2027 · Sábado", subtitle: "Série Ouro", sector: "Setor 02 · Lugar livre",
    tickets: [{ id: "aura-06-un", label: "Unissex | Lote 2", price: 2020 }] },
  { id: "aura-07-02", label: "Camarote Aura | 07/02/2027 · Domingo", subtitle: "Grupo Especial", sector: "Setor 02 · Lugar livre",
    tickets: [{ id: "aura-07-un", label: "Unissex | Lote 2", price: 3180 }] },
  { id: "aura-08-02", label: "Camarote Aura | 08/02/2027 · Segunda-Feira", subtitle: "Grupo Especial", sector: "Setor 02 · Lugar livre",
    tickets: [{ id: "aura-08-un", label: "Unissex | Lote 2", price: 3180 }] },
  { id: "aura-09-02", label: "Camarote Aura | 09/02/2027 · Terça-Feira", subtitle: "Grupo Especial", sector: "Setor 02 · Lugar livre",
    tickets: [{ id: "aura-09-un", label: "Unissex | Lote 2", price: 3180 }] },
  { id: "aura-10-02", label: "Camarote Aura | 10/02/2027 · Quarta-Feira", subtitle: "Apuração", sector: "Setor 02 · Lugar livre",
    tickets: [{ id: "aura-10-un", label: "Unissex | Lote 1", price: 1800 }] },
  { id: "aura-13-02", label: "Camarote Aura | 13/02/2027 · Sábado Campeãs", subtitle: "Campeãs Grupo Especial", sector: "Setor 02 · Lugar livre",
    tickets: [{ id: "aura-13-un", label: "Unissex | Lote 2", price: 3700 }] },
];

const INFO = (
  <>
    <p>O <strong>Camarote AURA</strong> é um espaço onde a energia do Carnaval se transforma em experiência. Uma celebração sensorial que une a vibração única da Sapucaí à sofisticação de serviços exclusivos. Aqui, a presença é poder: cada detalhe foi pensado para amplificar o brilho de quem vive intensamente o agora.</p>
    <p>Com a frisa debruçada para o coração da Sapucaí — ao lado do primeiro recuo da bateria — inauguramos nosso primeiro ano de avenida em um local único, nunca antes aberto ao público.</p>

    <p style={{ marginTop: 20 }}><strong>Tudo o que você precisa saber sobre esta experiência:</strong></p>
    <ul style={{ margin: "8px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Local exclusivo no Setor 2</li>
      <li>Visão privilegiada dos desfiles</li>
      <li>Open bar premium</li>
      <li>Experiências gastronômicas</li>
      <li>Grandes shows</li>
      <li>Customização de camisas</li>
      <li>Meeting Point e Transfer (Ida e Volta)*</li>
    </ul>
    <p style={{ fontSize: 13, color: "#5e6473", marginTop: 6 }}>*Não há operação de transfers nos dias 31 de janeiro e 10 de fevereiro.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>ATRAÇÕES</h3>
    <div style={{ marginTop: 12 }}>
      <p><strong>• 31/01 — Domingo (Ensaio Técnico)</strong><br/>Mumuzinho.</p>
      <p><strong>• 05/02 — Sexta-feira (Série Ouro)</strong><br/>Sorriso Maroto e Henry Freitas.</p>
      <p><strong>• 06/02 — Sábado (Série Ouro)</strong><br/>Ludmilla, Péricles e João Gabriel.</p>
      <p><strong>• 07/02 — Domingo (Grupo Especial)</strong><br/>Filipe Ret e Yan.</p>
      <p><strong>• 08/02 — Segunda-feira (Grupo Especial)</strong><br/>Dilsinho e Matuê.</p>
      <p><strong>• 09/02 — Terça-feira (Grupo Especial)</strong><br/>Felipe Amorim e Belo.</p>
      <p><strong>• 10/02 — Quarta-feira (Apuração)</strong><br/>João Gomes e Arca de Noé DJ Set.</p>
      <p><strong>• 13/02 — Sábado Campeãs (Campeãs — Grupo Especial)</strong><br/>Léo Foguete, Nattanzinho Lima e Cabelinho.</p>
    </div>
    <p style={{ marginTop: 12, fontSize: 14, color: "#5e6473" }}>A programação completa será divulgada em breve nesta plataforma e em nossas redes sociais. Siga @camaroteaura.</p>

    <h3 style={{ marginTop: 32, fontSize: 18 }}>Autorização de Uso de Imagem</h3>
    <p style={{ marginTop: 12, fontSize: 14 }}>Ao adquirir o ingresso, o consumidor aceita automaticamente a utilização de sua imagem nos meios de comunicação do Camarote Aura e de seus respectivos patrocinadores. O evento será registrado em foto e vídeo para posterior publicação, transmissão e divulgação em diversas mídias, nacionais e internacionais.</p>

    <h3 style={{ marginTop: 24, fontSize: 18 }}>Classificação Etária</h3>
    <p style={{ marginTop: 12, fontSize: 14 }}>Proibida a entrada de menores de 18 anos, mesmo que emancipados ou acompanhados por responsáveis legais. Será exigido documento oficial com foto para comprovação de idade: RG, CNH, passaporte ou documento equivalente para estrangeiros. Documentação falsa será notificada às autoridades competentes.</p>

    <div style={{ marginTop: 24 }}>
      <p><strong>Rio de Janeiro</strong></p>
      <p><strong>Datas:</strong> 31 de janeiro, 5, 6, 7, 8, 9, 10 e 13 de fevereiro de 2027.</p>
      <p><strong>Horário de Abertura do Camarote:</strong> Em breve mais informações.</p>
      <p><strong>Local:</strong> Sambódromo da Marquês de Sapucaí — Setor 02</p>
      <p><strong>Endereço:</strong> R. Marquês de Sapucaí — Santo Cristo, Rio de Janeiro — RJ, 20220-007.</p>
      <p><strong>Classificação:</strong> 18 anos.</p>
      <p><strong>Taxa de Serviço Online:</strong> Sem taxa.</p>
      <p><strong>Limite de ingressos por CPF:</strong> 04 (por dia)</p>
      <p><strong>Venda Geral:</strong> 04/08/2026 às 12h.</p>
      <p><strong>Para compras online:</strong> 2X sem juros, 3 a 10X com juros e PIX.</p>
    </div>

    <h3 style={{ marginTop: 32, fontSize: 18 }}>Outras Informações</h3>
    <div style={{ marginTop: 12, fontSize: 14 }}>
      <p>O convite possui cadastramento obrigatório da biometria facial do participante, não sendo permitida transferência após a sua compra. O credenciamento e a troca da sua camisa só poderão ser feitos no Meeting Point após a validação da biometria cadastrada no aplicativo Quentro. Lembrando que não é permitida a retirada por terceiros.</p>
      <p>Não será permitida, sob qualquer hipótese, a solicitação ou efetivação de cancelamento, estorno ou reembolso de ingressos no dia de realização do evento.</p>
      <p>Os ingressos para compras online serão exclusivamente em formato digital e estarão disponíveis 30 dias antes do evento. Enviaremos ao e-mail de cadastro dos compradores a disponibilidade dos ingressos no app Quentro.</p>
    </div>
  </>
);

export default function CamaroteAura() {
  return (
    <CamaroteLayout
      name="Aura"
      slug="aura"
      hero={{
        image: "https://customer-assets-39nsmqrw.emergentagent.net/job_donas-rock--8yxkcwes/artifacts/c4d178cdc12cb8eb_imgi_3_c047c8c3-5e9b-4dba-836f-a1bd52101a04-pesokok-ticketmaster---header.png",
      }}
      dates={DATES}
      info={INFO}
      placeholderText={{ title: "Escolha Pacote ou uma data", hint: "Escolha Pacote ou uma data da lista para ver seus ingressos." }}
    />
  );
}
