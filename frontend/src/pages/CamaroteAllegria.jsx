import CamaroteLayout from "./CamaroteLayout";

const DATES = [
  { id: "30-01-2027", label: "Camarote Allegria | 30/01/2027 | Sábado", subtitle: "Viva Sapucaí", sector: "Setor 11 · Lugar livre",
    tickets: [
      { id: "fem-30", label: "Feminino | Lote 2", price: 1240 },
      { id: "mas-30", label: "Masculino | Lote 2", price: 1440 },
    ] },
  { id: "06-02-2027", label: "Camarote Allegria | 06/02/2027 | Sábado", subtitle: "Imensidão de Allegria", sector: "Setor 11 · Lugar livre",
    tickets: [
      { id: "fem-06", label: "Feminino | Lote 2", price: 2140 },
      { id: "mas-06", label: "Masculino | Lote 3", price: 2640 },
    ] },
  { id: "07-02-2027", label: "Camarote Allegria | 07/02/2027 | Domingo", subtitle: "Allegria, Confete e Serpentina", sector: "Setor 11 · Lugar livre",
    tickets: [
      { id: "fem-07", label: "Feminino | Lote 2", price: 4040 },
      { id: "mas-07", label: "Masculino | Lote 2", price: 4540 },
    ] },
  { id: "08-02-2027", label: "Camarote Allegria | 08/02/2027 | Segunda-Feira", subtitle: "Explosão de Allegria", sector: "Setor 11 · Lugar livre",
    tickets: [
      { id: "fem-08", label: "Feminino | Lote 3", price: 4340 },
      { id: "mas-08", label: "Masculino | Lote 3", price: 5040 },
    ] },
  { id: "09-02-2027", label: "Camarote Allegria | 09/02/2027 | Terça-Feira", subtitle: "Brilhante Allegria Eterna", sector: "Setor 11 · Lugar livre",
    tickets: [
      { id: "fem-09", label: "Feminino | Lote 2", price: 4040 },
      { id: "mas-09", label: "Masculino | Lote 2", price: 4540 },
    ] },
  { id: "10-02-2027", label: "Camarote Allegria | 10/02/2027 | Quarta-Feira", subtitle: "Feijoajay", sector: "Setor 11 · Lugar livre",
    tickets: [
      { id: "fem-10", label: "Feminino | Lote 2", price: 1740 },
      { id: "mas-10", label: "Masculino | Lote 3", price: 2540 },
    ] },
  { id: "13-02-2027", label: "Camarote Allegria | 13/02/2027 | Sábado Campeãs", subtitle: "Allegria Infinitha", sector: "Setor 11 · Lugar livre",
    tickets: [
      { id: "fem-13", label: "Feminino | Lote 3", price: 4640 },
      { id: "mas-13", label: "Masculino | Lote 4", price: 5940 },
    ] },
];

const INFO = (
  <>
    <p>O <strong>Camarote Allegria 2027</strong> é o ponto alto do <strong>Carnaval!</strong> Com uma estrutura que foge do comum, uma frisa ampla e uma vista privilegiada da Avenida, para você curtir cada momento dos desfiles sem interrupção, com direito a open bar e open food premium.</p>
    <p>Além de tudo isso, o Camarote Allegria é famoso por atrair um dos públicos mais animados da Sapucaí e tem a programação mais intensa da Avenida. Uma allegria sem fim com 7 dias de festas: <strong>30/01, 06/02, 07/02, 08/02, 09/02, 10/02 e 13/02 de 2027</strong>.</p>
    <p>Localizado no Setor 11 da Marquês de Sapucaí, se você quer viver o melhor do Carnaval, o Camarote Allegria 2027 é o lugar certo!</p>
    <p><strong>Te esperamos para viver uma allegria sem fim.</strong></p>

    <div style={{ marginTop: 24 }}>
      <p><strong>Rio de Janeiro</strong></p>
      <p><strong>Datas:</strong> 30/01, 06, 07, 08, 09, 10 e 13 de fevereiro de 2027.</p>
      <p><strong>Horário de Abertura do Camarote:</strong> 30/01 — 18h às 4h; 06/02 — 20h; 07/02 — 20h; 08/02 — 20h; 09/02 — 20h; 10/02 — 15h; 13/02 — 20h.</p>
      <p><strong>Local:</strong> Sambódromo da Marquês de Sapucaí — Setor 11</p>
      <p><strong>Endereço:</strong> R. Marquês de Sapucaí — Santo Cristo, Rio de Janeiro — RJ, 20220-007.</p>
      <p><strong>Classificação:</strong> 18 anos</p>
      <p><strong>Taxa de Serviço Online:</strong> Sem taxa.</p>
      <p><strong>Limite de ingressos por CPF:</strong> 04</p>
      <p><strong>Pré Venda:</strong> <span style={{ textDecoration: "line-through", color: "#999" }}>23/07/2026 às 12h00</span> ESGOTADO</p>
      <p><strong>Venda Geral:</strong> 11/08/2026 às 12h00</p>
      <p><strong>Para compras online:</strong> Cartões de Crédito em até 6x, sendo as 2 primeiras parcelas sem juros e PIX.</p>
    </div>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>LINE-UP</h3>
    <div style={{ marginTop: 12 }}>
      <p><strong>• 30/01 — Sábado Pré · Viva Sapucaí</strong><br/>Belo, Felipe Lima, Ric Rulie, DJ Marie Bouret, Lucce, Allegria Takeover, Anthony, Saraiv.</p>
      <p><strong>• 06/02 — Sábado · Imensidão de Allegria</strong><br/>Péricles, Buchecha, Julio Sereno, CKTO B2B Ber Grups, Murillo Carvalho, Sarah Leonel, Allegria Takeover, Matheus Fonseca.</p>
      <p><strong>• 07/02 — Domingo · Allegria, Confete e Serpentina</strong><br/>MAZ, Banca Eva, Syon Trio, Gigga, GAL, Caue Ramos, Ulas, Davini, Allegria Takeover, Matheus Fonseca.</p>
      <p><strong>• 08/02 — Segunda · Explosão de Allegria</strong><br/>João Gomes, Ludmilla, Léo Foguete, Gigga, Marina Diniz, Sarah Leonel, Marcelino Brabo, Matheus Fonseca, Allegria Takeover.</p>
      <p><strong>• 09/02 — Terça · Brilhante Allegria Eterna</strong><br/>Jorge & Mateus, Felipe Amorim, Bruna Lennon, ETTA, LS, Lucce, Allegria Takeover, Bloco das Gaúchas DJ Set.</p>
      <p><strong>• 10/02 — Quarta · Feijoajay</strong><br/>Clayton & Romário, Matheus Fernandes, Thiago Martins, Gigga, Marcelo Botelho, Ulas, Lucce, Forbes, Marina Diniz, Brunetta, Allegria Takeover.</p>
      <p><strong>• 13/02 — Campeãs · Allegria Infinitha</strong><br/>Nattan, Thiaguinho, Pedro Sampaio, Lucce, Canoa DJ's, Baile do Ed, Matheus Fonseca, Allegria Takeover, ETTA, Arca de Noé DJ Set.</p>
    </div>

    <h3 style={{ marginTop: 32, fontSize: 18 }}>Outras Informações</h3>
    <div style={{ marginTop: 12, fontSize: 14 }}>
      <p>O convite é pessoal, nominal e intransferível. Não sendo permitida a transferência após sua compra.</p>
      <p>O convite possui cadastramento obrigatório da biometria facial do participante. O credenciamento e a troca da sua camisa só poderão ser feitos no Meeting Point após a validação da biometria cadastrada no aplicativo Quentro. Não é permitida a retirada por terceiros.</p>
      <p>O(a) Cliente declara ter ciência de que a entrada em cada dia do evento se dará mediante o uso simultâneo da camisa com cor específica e identificação individual de acesso. O uso da camisa de acordo com as regras de customização é imprescindível e obrigatório durante toda a permanência no camarote.</p>
      <p>Ao participar do evento, você expressa autorização à empresa realizadora a promover a utilização de sua imagem em peças publicitárias e/ou promocionais vinculadas ao Camarote Allegria, bem como em suas páginas na internet e redes sociais (Facebook, Instagram, entre outras).</p>
      <p>O serviço de open food pode variar de acordo com a data do evento.</p>
      <p>O evento é aberto e está sujeito às condições climáticas.</p>
      <p>É expressamente proibido o retorno ao evento após a saída.</p>
      <p>Evento permitido somente para maiores de 18 anos.</p>
      <p>Não nos responsabilizamos por custos de hospedagem.</p>
      <p>A Ticketmaster é a única plataforma oficial de vendas. Não nos responsabilizamos por convites adquiridos em outro local.</p>
      <p>Não será permitida, sob qualquer hipótese, a solicitação ou efetivação de cancelamento, estorno ou reembolso de ingressos no dia de realização do evento.</p>
      <p>Os ingressos para compras online serão exclusivamente em formato digital e estarão disponíveis 30 dias antes do evento. Enviaremos ao e-mail de cadastro dos compradores a disponibilidade dos ingressos no app Quentro.</p>
    </div>
  </>
);

export default function CamaroteAllegria() {
  return (
    <CamaroteLayout
      name="Allegria"
      slug="allegria"
      hero={{ image: "https://customer-assets-39nsmqrw.emergentagent.net/job_donas-rock--8yxkcwes/artifacts/08cd06b466181c6a_imgi_3_6fe8c15a-3b0e-4677-914b-be3cff524976-oknovo-allegria-1.png" }}
      dates={DATES}
      info={INFO}
    />
  );
}
