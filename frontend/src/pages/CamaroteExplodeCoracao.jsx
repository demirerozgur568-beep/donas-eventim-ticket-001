import CamaroteLayout from "./CamaroteLayout";

const DATES = [
  { id: "ec-pacote", label: "Pacote", subtitle: "", sector: "Lugar livre",
    tickets: [
      { id: "ec-combo-serie-ouro", label: "Combo Série Ouro (Dias 05 e 06/02/27) · Lugar livre", price: 2500 },
    ] },
  { id: "ec-05-02", label: "Camarote Explode Coração | 05/02/2027 | Sexta-Feira", subtitle: "Série Ouro", sector: "Setor 04 · Lugar livre",
    tickets: [{ id: "ec-05-l1", label: "Lote 1", price: 1400 }] },
  { id: "ec-06-02", label: "Camarote Explode Coração | 06/02/2027 | Sábado", subtitle: "Série Ouro", sector: "Setor 04 · Lugar livre",
    tickets: [{ id: "ec-06-l2", label: "Lote 2", price: 1500 }] },
  { id: "ec-07-02", label: "Camarote Explode Coração | 07/02/2027 | Domingo", subtitle: "Grupo Especial", sector: "Setor 04 · Lugar livre",
    tickets: [{ id: "ec-07-l2", label: "Lote 2", price: 2600 }] },
  { id: "ec-08-02", label: "Camarote Explode Coração | 08/02/2027 | Segunda-Feira", subtitle: "Grupo Especial", sector: "Setor 04 · Lugar livre",
    tickets: [{ id: "ec-08-l2", label: "Lote 2", price: 2600 }] },
  { id: "ec-09-02", label: "Camarote Explode Coração | 09/02/2027 | Terça-Feira", subtitle: "Grupo Especial", sector: "Setor 04 · Lugar livre",
    tickets: [{ id: "ec-09-l2", label: "Lote 2", price: 2600 }] },
  { id: "ec-13-02", label: "Camarote Explode Coração | 13/02/2027 | Campeãs", subtitle: "Campeãs Grupo Especial", sector: "Setor 04 · Lugar livre",
    tickets: [{ id: "ec-13-l2", label: "Lote 2", price: 2600 }] },
];

const INFO = (
  <>
    <h3 style={{ marginTop: 0, fontSize: 18, letterSpacing: 2 }}>CAMAROTE EXPLODE CORAÇÃO · 2027</h3>
    <p><strong>O carnaval de quem ama o carnaval.</strong></p>
    <p>Em sua <strong>3ª edição</strong>, o Explode Coração chega ao Carnaval 2027 fiel ao que sempre foi: o camarote de quem vive a Sapucaí pelo samba, pela avenida e pela emoção de ver o maior espetáculo da terra de pertinho.</p>
    <p>O Explode Coração nasceu para o instante em que a bateria entra na avenida e o peito deixa de ser seu. Um espaço <strong>intimista</strong>, com conforto de verdade: atendimento próximo, <strong>open bar e gastronomia de alto nível</strong>, tudo sem fila, e atrações nos intervalos dos desfiles voltadas a quem curte samba de verdade.</p>
    <p>Intimista, mais próximo: o Explode Coração é o ponto de encontro de quem celebra o Carnaval pelo que ele é.</p>
    <p><strong>Garanta seu lugar e viva o carnaval de verdade.</strong></p>

    <div style={{ marginTop: 32 }}>
      <p><strong>Rio de Janeiro</strong></p>
      <p><strong>Datas:</strong> 05, 06, 07, 08, 09 e 13 de fevereiro de 2027.</p>
      <p><strong>Horário de Abertura do Camarote:</strong> Em breve mais informações.</p>
      <p><strong>Local:</strong> Sambódromo da Marquês de Sapucaí — Setor 4.</p>
      <p><strong>Endereço:</strong> R. Marquês de Sapucaí — Santo Cristo, Rio de Janeiro - RJ, CEP 20220-007.</p>
      <p><strong>Classificação:</strong> 18 anos</p>
      <p><strong>Taxa de Serviço Online:</strong> Sem taxa.</p>
      <p><strong>Limite de ingressos por CPF:</strong> 04</p>
      <p><strong>Venda Geral:</strong> 20/08 às 00h01.</p>
      <p><strong>Para compras online:</strong> cartões de crédito em até 6x, sendo as 2 primeiras parcelas sem juros, ou PIX.</p>
    </div>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>OUTRAS INFORMAÇÕES</h3>
    <p>Ao participar do evento, você expressa autorização à empresa realizadora do citado evento a promover a utilização de sua imagem em peças publicitárias e/ou promocionais vinculadas ao Camarote Explode Coração, bem como em suas páginas (Internet) e nas redes sociais.</p>
    <p>Não será permitida, sob qualquer hipótese, a solicitação ou efetivação de cancelamento, estorno ou reembolso de ingressos no dia de realização do Evento.</p>
  </>
);

export default function CamaroteExplodeCoracao() {
  return (
    <CamaroteLayout
      name="Camarote Explode Coração"
      slug="explode-coracao"
      hero={{
        image: "https://customer-assets-39nsmqrw.emergentagent.net/job_donas-rock--8yxkcwes/artifacts/6982687d8ad2315c_imgi_3_3baa8f08-8a0b-406e-b074-4306f781c651-1920x720-explode-coracao-1.png",
      }}
      dates={DATES}
      info={INFO}
    />
  );
}
