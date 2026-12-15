import CamaroteLayout from "./CamaroteLayout";

const DATES = [
  { id: "nosso-pacote", label: "Pacote", subtitle: "Nosso Camarote | Pacote todos os dias", sector: "Lugar livre",
    tickets: [
      { id: "nosso-pct-fem", label: "Feminino - Lote 1 (Todos os dias)", price: 14560.50 },
      { id: "nosso-pct-mas", label: "Masculino - Lote 1 (Todos os dias)", price: 18133.90 },
    ] },
  { id: "nosso-05-02", label: "Nosso Camarote | 05/02/2027 - Sexta-Feira", subtitle: "Série Ouro", sector: "Setor 10 · Lugar livre",
    tickets: [
      { id: "nosso-05-fem", label: "Feminino - Lote 2", price: 1650 },
      { id: "nosso-05-mas", label: "Masculino - Lote 2", price: 2140 },
    ] },
  { id: "nosso-06-02", label: "Nosso Camarote | 06/02/2027 - Sábado", subtitle: "Série Ouro", sector: "Setor 10 · Lugar livre",
    tickets: [
      { id: "nosso-06-fem", label: "Feminino - Lote 3", price: 1960 },
      { id: "nosso-06-mas", label: "Masculino - Lote 3", price: 2530 },
    ] },
  { id: "nosso-07-02", label: "Nosso Camarote | 07/02/2027 - Domingo", subtitle: "Grupo Especial", sector: "Setor 10 · Lugar livre",
    tickets: [
      { id: "nosso-07-fem", label: "Feminino - Lote 1", price: 3445 },
      { id: "nosso-07-mas", label: "Masculino - Lote 1", price: 4321 },
    ] },
  { id: "nosso-08-02", label: "Nosso Camarote | 08/02/2027 - Segunda-Feira", subtitle: "Grupo Especial", sector: "Setor 10 · Lugar livre",
    tickets: [
      { id: "nosso-08-fem", label: "Feminino - Lote 1", price: 3445 },
      { id: "nosso-08-mas", label: "Masculino - Lote 1", price: 4321 },
    ] },
  { id: "nosso-09-02", label: "Nosso Camarote | 09/02/2027 - Terça-Feira", subtitle: "Grupo Especial", sector: "Setor 10 · Lugar livre",
    tickets: [
      { id: "nosso-09-fem", label: "Feminino - Lote 3", price: 4360 },
      { id: "nosso-09-mas", label: "Masculino - Lote 3", price: 5451 },
    ] },
  { id: "nosso-13-02", label: "Nosso Camarote | 13/02/2027 - Sábado Campeãs", subtitle: "Campeãs Grupo Especial", sector: "Setor 10 · Lugar livre",
    tickets: [
      { id: "nosso-13-fem", label: "Feminino - Lote 3", price: 4980 },
      { id: "nosso-13-mas", label: "Masculino - Lote 3", price: 5881 },
    ] },
];

const INFO = (
  <>
    <p>O <strong>NOSSO 2027</strong> está pronto para o Carnaval! A maior estrutura da Sapucaí, vista privilegiada da Avenida e uma frisa incrível, para você curtir a magia dos desfiles com direito a <strong>open bar</strong> e <strong>open food premium</strong>.</p>
    <p>Celebramos <strong>6 dias de festa</strong>: 05, 06, 07, 08, 09 e 13 de fevereiro de 2027.</p>
    <p>Garanta já seus ingressos e dê início à contagem regressiva do Nosso Carnaval.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>ATENÇÃO</h3>
    <ul style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Os ingressos do NOSSO 2027 são pessoais, nominais e intransferíveis.</li>
      <li>Compra limitada a 4 (quatro) ingressos por CPF.</li>
      <li>Evento 18+. Não é permitida a entrada de menores de idade no NOSSO 2027.</li>
      <li>Para comprovação de maioridade, será obrigatória a apresentação de documento oficial e original com foto. A tentativa de apresentação de documentação incompatível será notificada às autoridades competentes.</li>
    </ul>

    <div style={{ marginTop: 32 }}>
      <p><strong>Rio de Janeiro</strong></p>
      <p><strong>Datas:</strong> 05, 06, 07, 08, 09 e 13 de fevereiro de 2027.</p>
      <p><strong>Horário de Abertura do Camarote:</strong> Em breve mais informações.</p>
      <p><strong>Local:</strong> Sambódromo da Marquês de Sapucaí — Setor 10.</p>
      <p><strong>Endereço:</strong> R. Marquês de Sapucaí — Santo Cristo, Rio de Janeiro - RJ, CEP 20220-007.</p>
      <p><strong>Classificação:</strong> 18 anos</p>
      <p><strong>Taxa de Serviço Online:</strong> Sem taxa.</p>
      <p><strong>Limite de ingressos por CPF:</strong> 04</p>
      <p><strong>Pré-Venda:</strong> 06/05/2026 às 20h00.</p>
      <p><strong>Início das Vendas:</strong> Em breve mais informações.</p>
      <p><strong>Para compras online:</strong> à vista ou até 04x com juros e PIX.</p>
    </div>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>EXPERIÊNCIAS</h3>
    <ul style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Open bar de bebidas premium.</li>
      <li>Open food completo.</li>
      <li>Transfer de ida e volta (do ponto de encontro ao NOSSO).</li>
      <li>Localização privilegiada (Setor 10, ao lado dos jurados).</li>
      <li>Meeting Point.</li>
      <li>Camisetas oficiais customizáveis.</li>
      <li>Maior estrutura da Avenida.</li>
      <li>Melhores atrações.</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>MEETING POINT</h3>
    <p>Nosso Meeting Point será no <strong>Hotel Nacional</strong>, localizado na Avenida Niemeyer, 769 — São Conrado, Rio de Janeiro.</p>
    <p>Lá é onde a mágica da customização acontece e o ponto estratégico para embarque e desembarque do transfer, que te levará até a Sapucaí!</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>CONFIRA NOSSO REGULAMENTO · CREDENCIAMENTO</h3>
    <p>O processo de credenciamento é obrigatório, pessoal e intransferível. Todas as pessoas que comparecerão ao NOSSO 2027 devem passar pelo processo de credenciamento presencialmente no Meeting Point.</p>
    <p><strong>O que é necessário para realizar o credenciamento?</strong></p>
    <p>Antes de ir ao Meeting Point para retirar seu kit, é importante:</p>
    <ol style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Completar o processo de credenciamento e cadastramento facial no app Quentro.</li>
      <li>Ter o QR Code dinâmico válido em seu app Quentro.</li>
      <li>Estar portando documento oficial e original com foto.</li>
    </ol>
    <p style={{ marginTop: 16 }}><strong>Posso fazer o credenciamento de outra pessoa?</strong> Não. O credenciamento não pode ser efetuado por terceiros, devendo o participante se dirigir até o Meeting Point no devido horário de funcionamento.</p>
    <p><strong>Onde devo fazer meu credenciamento?</strong> No Meeting Point do NOSSO 2027, no Hotel Nacional (Avenida Niemeyer, 769 — São Conrado, Rio de Janeiro).</p>
    <p><strong>Quando devo fazer meu credenciamento?</strong> Estaremos te aguardando nos dias 01, 02, 03, 04, 05, 06, 07, 08, 09, 12 e 13 de fevereiro de 2027, das 10h às 21h.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>TERMO DE USO DE IMAGEM</h3>
    <p>Ao adquirir o ingresso, o consumidor aceita a utilização da sua imagem nos meios de comunicação do NOSSO — incluindo, mas não se limitando a Instagram, Facebook e demais canais — em território nacional e internacional, em decorrência da realização do evento, sem qualquer contraprestação financeira por parte da organização.</p>
    <p>O NOSSO será filmado, gravado e fotografado para posterior publicação, transmissão, retransmissão, armazenagem, reprodução e/ou divulgação em televisão, cinema, rádio, internet, publicidade em geral e qualquer outro veículo de comunicação ou tipo de mídia.</p>
    <p>A organização poderá licenciar o uso dessas imagens e gravações aos patrocinadores do evento para fins de promoção, bem como utilizá-las para garantir a segurança do NOSSO e/ou fornecê-las às autoridades, caso solicitado.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>MEDIDAS SANITÁRIAS</h3>
    <p>Ao adquirir o ingresso, o cliente aceita os Termos da Política do Evento, em especial a inexistência de responsabilidade da organização quanto a eventual contaminação por Covid-19 ou outra doença contagiosa, bem como suas consequências. Quem estiver com suspeita ou comprovadamente contaminado por qualquer doença contagiosa se compromete a não comparecer ao evento.</p>
    <p>Em caso de cancelamento do evento por determinação das autoridades, a organização fica isenta de todos os custos de transporte e hospedagem que possam ter sido assumidos previamente pelo cliente.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>MENORES DE 18 ANOS</h3>
    <p>É proibida a entrada de menores, mesmo que emancipados ou acompanhados dos pais ou responsável legal. A idade mínima para entrada no "NOSSO 2027" é de 18 (dezoito) anos completos até a data de sua realização.</p>
    <p><strong>Importante:</strong> para comprovar sua maioridade, será obrigatória a apresentação de documento oficial com foto emitido pelo Governo Brasileiro (RG, passaporte ou CNH originais) ou, no caso de estrangeiros, documento oficial emitido pela autoridade governamental do país de origem.</p>
    <p>A tentativa de apresentação de documentação incompatível será notificada às autoridades competentes.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>ATRAÇÕES MUSICAIS</h3>
    <p>O ingresso do NOSSO 2027 dá acesso ao camarote no Setor 10 do Sambódromo, na data adquirida, e aos serviços nele incluídos, tendo como atração principal os desfiles das escolas de samba. As apresentações musicais no camarote são complementares à experiência. Elas são divulgadas aos poucos, a critério da organização, e podem ter horário, ordem ou composição alterados por motivos técnicos, operacionais ou por decisão dos próprios artistas.</p>
    <p>Por isso, a compra do ingresso não depende da divulgação, da confirmação ou da presença de nenhuma atração específica. Não caberá cancelamento, reembolso ou troca de data com base apenas na divulgação ou na ausência de divulgação de atrações musicais, no line-up anunciado, na substituição de um artista ou na preferência do comprador. Em caso de cancelamento ou substituição de uma atração musical anunciada, a organização fará o possível para oferecer atração de porte equivalente.</p>
    <p>Esta regra não afeta o direito de arrependimento em até 7 (sete) dias da compra realizada pela internet (art. 49 do Código de Defesa do Consumidor). Também não afeta os direitos do consumidor em caso de cancelamento, adiamento ou alteração relevante do Evento, nos termos da legislação aplicável.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>REGRAS LIESA</h3>
    <p>O cliente pode ser retirado do evento, sem direito a reembolso, caso ingresse ou permaneça no local sem o devido credenciamento, caso tente ultrapassar os limites de acesso, como a pista de desfile do Sambódromo, ou adote conduta incompatível com a ética e respeito ao próximo.</p>
    <p>Ao comprar o ingresso, o consumidor entende e concorda que seus dados pessoais poderão ser disponibilizados à LIESA e à Ticketmaster para fins de controle de acesso ao evento. Caso a compra seja feita para terceiros — familiares, amigos ou convidados —, é responsabilidade de quem compra informar previamente cada um deles sobre esse compartilhamento de dados, já que o acesso ao NOSSO depende do cadastramento facial e da credencial pessoal e intransferível de cada participante.</p>
  </>
);

export default function CamaroteNosso() {
  return (
    <CamaroteLayout
      name="Nosso Camarote"
      slug="nosso"
      hero={{
        image: "https://customer-assets-39nsmqrw.emergentagent.net/job_donas-rock--8yxkcwes/artifacts/176e707e88b966bc_imgi_3_64a07775-40c9-484b-93df-f6303dce11c8-banner1-1.png",
      }}
      dates={DATES}
      info={INFO}
    />
  );
}
