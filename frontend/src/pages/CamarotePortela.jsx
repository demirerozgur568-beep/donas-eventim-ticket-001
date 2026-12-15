import CamaroteLayout from "./CamaroteLayout";

const makeDay = (id, label, subtitle, prices) => ({
  id, label, subtitle, sector: "Setor 03 · Lugar livre",
  tickets: [
    { id: `${id}-trio`, label: "Combo Trio | Lote 1", price: prices.trio },
    { id: `${id}-bf`,   label: "Promocional Black Friday", price: prices.bf },
    { id: `${id}-dup`,  label: "Combo Dupla | Lote 1", price: prices.dup },
    { id: `${id}-ing`,  label: "Ingresso | Lote 1", price: prices.ing },
  ],
});

const DATES = [
  makeDay("por-05-02", "Camarote Portela | 05/02/2027 · Sexta-Feira", "Série Ouro",
    { trio: 1333.33, bf: 1485, dup: 1500, ing: 1650 }),
  makeDay("por-06-02", "Camarote Portela | 06/02/2027 · Sábado", "Série Ouro",
    { trio: 1666.66, bf: 1701, dup: 1740, ing: 1890 }),
  makeDay("por-07-02", "Camarote Portela | 07/02/2027 · Domingo", "Grupo Especial",
    { trio: 2500, bf: 2511, dup: 2640, ing: 2790 }),
  makeDay("por-08-02", "Camarote Portela | 08/02/2027 · Segunda-Feira", "Grupo Especial",
    { trio: 2700, bf: 2691, dup: 2840, ing: 2990 }),
  makeDay("por-09-02", "Camarote Portela | 09/02/2027 · Terça-Feira", "Grupo Especial",
    { trio: 2933.33, bf: 2961, dup: 3140, ing: 3290 }),
  makeDay("por-13-02", "Camarote Portela | 13/02/2027 · Sábado Campeãs", "Campeãs Grupo Especial",
    { trio: 2933.33, bf: 2961, dup: 3140, ing: 3290 }),
];

const INFO = (
  <>
    <p>Prepare-se para uma experiência inesquecível dentro do <strong>"Maior Show da Terra"</strong>. O <strong>Camarote Portela</strong> está pronto pra te receber no carnaval da Sapucaí em 2027!</p>
    <p>Localizado em local estratégico no <strong>Setor 3</strong>, seja das superfrisas ou nos lounges superiores, os foliões poderão desfrutar da melhor vista para os desfiles, de frente para o primeiro recuo da bateria, podendo aproveitar desde o ponto da concentração.</p>
    <p>O ingresso do Camarote Portela dá direito a serviços de <strong>open bar e buffet liberado</strong> da melhor qualidade, do início ao fim do evento; além de shows de grandes nomes do samba realizados nos intervalos dos desfiles. Também está incluso transporte de ida e volta, saindo do meeting point em local estratégico, onde também é possível retirar seu ingresso e customizar seu abadá.</p>
    <p style={{ color: "#5e6473" }}>Mais informações em breve...</p>

    <div style={{ marginTop: 24 }}>
      <p><strong>Rio de Janeiro</strong></p>
      <p><strong>Datas:</strong> 05, 06, 07, 08, 09 e 13 de fevereiro de 2027.</p>
      <p><strong>Local:</strong> Sambódromo da Marquês de Sapucaí — Setor 03</p>
      <p><strong>Endereço:</strong> R. Marquês de Sapucaí — Santo Cristo, Rio de Janeiro — RJ, 20220-007.</p>
      <p><strong>Classificação:</strong> 18 anos</p>
      <p><strong>Taxa de Serviço Online:</strong> Sem taxa.</p>
      <p><strong>Limite de ingressos por CPF:</strong> 04</p>
      <p><strong>Para compras online:</strong> cartões de crédito em até 10x, sendo as 2 primeiras parcelas sem juros, e PIX.</p>
    </div>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>OUTRAS INFORMAÇÕES</h3>
    <div style={{ marginTop: 12, fontSize: 14 }}>
      <p>O convite é pessoal, nominal e intransferível. Não é permitida a transferência após sua compra.</p>
      <p>O convite possui cadastramento obrigatório da biometria facial do participante. O credenciamento e a troca da sua camisa só poderão ser feitos no Meeting Point após a validação da biometria cadastrada no aplicativo Quentro. Lembrando que não é permitida a retirada por terceiros por conta da validação da Biometria Facial.</p>
      <p>O(a) Cliente declara ter ciência de que a entrada em cada dia do evento se dará mediante o uso simultâneo da camisa com cor específica e identificação individual de acesso. O uso da camisa de acordo com as regras de customização é imprescindível e obrigatório durante toda a permanência no camarote.</p>
      <p>Ao participar do evento, você expressa autorização à empresa realizadora a promover a utilização de sua imagem em peças publicitárias e/ou promocionais vinculadas ao Camarote Portela, bem como em suas páginas na internet e redes sociais (Facebook, Instagram, entre outras).</p>
      <p>O serviço de open food pode variar de acordo com a data do evento.</p>
      <p>O evento é aberto e está sujeito às condições climáticas.</p>
      <p>É expressamente proibido o retorno ao evento após a saída.</p>
      <p>Evento permitido somente para maiores de 18 anos.</p>
      <p>Não nos responsabilizamos por custos de hospedagem.</p>
      <p>A Ticketmaster é a única plataforma oficial de vendas. Não nos responsabilizamos por convites adquiridos em outro local.</p>
      <p>Não será permitida, sob qualquer hipótese, a solicitação ou efetivação de cancelamento, estorno ou reembolso de ingressos no dia de realização do evento.</p>
    </div>
  </>
);

export default function CamarotePortela() {
  return (
    <CamaroteLayout
      name="Portela"
      slug="portela"
      hero={{
        image: "https://customer-assets-39nsmqrw.emergentagent.net/job_donas-rock--8yxkcwes/artifacts/423b3f09f4ed9b2c_imgi_3_1480dd78-e152-437a-b4e7-d352aa822060-1920x720-2-1.png",
      }}
      dates={DATES}
      info={INFO}
    />
  );
}
