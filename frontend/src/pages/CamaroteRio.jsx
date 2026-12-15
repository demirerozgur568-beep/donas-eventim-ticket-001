import CamaroteLayout from "./CamaroteLayout";

const DATES = [
  { id: "rio-30-01", label: "30.01.27 | Sábado | Ensaios do Rio (OPEN BAR)", subtitle: "Ensaios do Rio", sector: "Setor 06 · Lugar livre",
    tickets: [{ id: "rio-30-l3", label: "Lote 3", price: 530 }] },
  { id: "rio-31-01", label: "31.01.27 | Domingo | Ensaios do Rio (OPEN BAR)", subtitle: "Ensaios do Rio", sector: "Setor 06 · Lugar livre",
    tickets: [{ id: "rio-31-l3", label: "Lote 3", price: 530 }] },
  { id: "rio-05-02", label: "05.02.27 | Sexta | Desfile Série Ouro", subtitle: "Série Ouro", sector: "Setor 06 · Lugar livre",
    tickets: [{ id: "rio-05-l4", label: "Lote 4", price: 1730 }] },
  { id: "rio-06-02", label: "06.02.27 | Sábado | Desfile Série Ouro", subtitle: "Série Ouro", sector: "Setor 06 · Lugar livre",
    tickets: [{ id: "rio-06-l5", label: "Lote 5", price: 1790 }] },
  { id: "rio-07-02", label: "07.02.27 | Domingo | Desfile Grupo Especial", subtitle: "Grupo Especial", sector: "Setor 06 · Lugar livre",
    tickets: [{ id: "rio-07-l4", label: "Lote 4", price: 3190 }] },
  { id: "rio-08-02", label: "08.02.27 | Segunda | Desfile Grupo Especial", subtitle: "Grupo Especial", sector: "Setor 06 · Lugar livre",
    tickets: [{ id: "rio-08-l4", label: "Lote 4", price: 3190 }] },
  { id: "rio-09-02", label: "09.02.27 | Terça | Desfile Grupo Especial", subtitle: "Grupo Especial", sector: "Setor 06 · Lugar livre",
    tickets: [{ id: "rio-09-l5", label: "Lote 5", price: 3430 }] },
  { id: "rio-13-02", label: "13.02.27 | Sábado | Desfile Campeãs", subtitle: "Campeãs Grupo Especial", sector: "Setor 06 · Lugar livre",
    tickets: [{ id: "rio-13-l4", label: "Lote 4", price: 3390 }] },
];

const INFO = (
  <>
    <h3 style={{ marginTop: 0, fontSize: 18, letterSpacing: 2 }}>O MAIOR ESPETÁCULO DA TERRA NO CAMAROTE MAIS DESEJADO DA SAPUCAÍ!</h3>
    <p>O <strong>Camarote Rio</strong> celebra <strong>12 anos de história</strong> e te convida para viver o maior espetáculo da Terra como nunca. Em 2027, ocuparemos novamente um super camarote de <strong>3 andares, com 3.000 m²</strong>, instalado no coração da Sapucaí, no <strong>Setor 6</strong>, a localização mais privilegiada da avenida, com vista panorâmica exclusiva e uma das maiores frisas do Sambódromo.</p>
    <p>O Camarote Rio é reconhecido por oferecer um serviço diferenciado, <strong>open bar premium</strong>, buffet completo com serviço volante, entradas, jantar, estações gourmet, sobremesas e café da manhã, além de meeting point com entrega de kits com a camisa exclusiva e serviço de customização gratuito. Ativações de marcas parceiras, espaços internos climatizados, espaço beleza, SPA e transfer ida e volta entre o Jockey Club (Gávea) e o Sambódromo completam a experiência, tudo pensado para você aproveitar cada momento do seu carnaval com total conforto.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>DATAS | RIO 27</h3>
    <p style={{ marginTop: 8 }}><strong>30.01.27</strong> | Sábado | Ensaios do Rio (OPEN BAR)</p>
    <p><strong>31.01.27</strong> | Domingo | Ensaios do Rio (OPEN BAR)</p>
    <p><strong>05.02.27</strong> | Sexta | Desfile Série Ouro — <em>Shows:</em> Belo, Melody e Maneirinho. <em>Escolas:</em> São Clemente, Unidos do Jacarezinho, Porto da Pedra, Vigário Geral, Acadêmicos de Niterói, União da Ilha, Unidos da Ponte e Unidos de Bangu.</p>
    <p><strong>06.02.27</strong> | Sábado | Desfile Série Ouro — <em>Shows:</em> Roda do D2, L7nnon e DJ Topo. <em>Escolas:</em> Santa Cruz, Inocentes de Belford Roxo, Estácio de Sá, Unidos de Padre Miguel, Arranco, Império Serrano, Em Cima da Hora, Botafogo Samba Clube e União do Parque Acari.</p>
    <p><strong>07.02.27</strong> | Domingo | Desfile Grupo Especial — <em>Shows:</em> Sorriso Maroto e Leandro Sapucahy. <em>Escolas:</em> União de Maricá, Beija-Flor, Paraíso do Tuiuti e Vila Isabel.</p>
    <p><strong>08.02.27</strong> | Segunda | Desfile Grupo Especial — <em>Shows:</em> Xande de Pilares e Yan. <em>Escolas:</em> Mocidade, Unidos da Tijuca, Salgueiro e Imperatriz Leopoldinense.</p>
    <p><strong>09.02.27</strong> | Terça | Desfile Grupo Especial — <em>Shows:</em> Mumuzinho e Pixote. <em>Escolas:</em> Portela, Viradouro, Grande Rio e Mangueira.</p>
    <p><strong>13.02.27</strong> | Sábado | Campeãs — <em>Shows:</em> Ferrugem e Thiago Martins. <em>Escolas:</em> As seis primeiras colocadas do Carnaval 2027.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>EXPERIÊNCIAS</h3>
    <ul style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>O maior super camarote com 3.000 m² de área útil.</li>
      <li>Kit folião com camisas exclusivas.*</li>
      <li>Ativações e experiências de marcas parceiras e patrocinadores.</li>
      <li>Vista panorâmica.</li>
      <li>Uma das maiores frisas da avenida.</li>
      <li>Open bar premium.</li>
      <li>Buffet completo e variado, incluindo serviço volante, entradas, jantar, estações gourmet, sobremesas e café da manhã.*</li>
      <li>Transfer ida e volta | Jockey Club (Gávea) × Camarote Rio × Jockey Club (Gávea).*</li>
      <li>Espaços internos totalmente climatizados.</li>
    </ul>
    <p style={{ fontSize: 13, color: "#5e6473", marginTop: 12 }}>*Entregas de camisas, transfer e open food não disponíveis para os dias 30/01 e 31/01. Serviços disponíveis somente nos dias 05/02 a 09/02 e 13/02.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>INFORMAÇÕES IMPORTANTES</h3>
    <ul style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Os ingressos do Camarote Rio são pessoais, nominais e intransferíveis após o credenciamento.</li>
      <li>Compra segura e garantida, somente através dos canais oficiais. Não compre de terceiros.</li>
      <li>O evento denominado Camarote Rio 2027 será realizado entre 30 de janeiro e 13 de fevereiro de 2027, no Setor 6 do Sambódromo da Marquês de Sapucaí, Rio de Janeiro - RJ.</li>
      <li>Classificação: 18 anos. Menores acima de 5 anos acompanhados dos respectivos responsáveis legais.</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>TERMO DE USO DE IMAGEM</h3>
    <ul style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Ao adquirir o ingresso, o consumidor aceita a utilização da sua imagem nos meios de comunicação do Camarote Rio — Instagram, TikTok, Facebook, etc. — no território nacional e internacional, em decorrência da realização do evento, sem qualquer contraprestação financeira por parte da organização.</li>
      <li>O Camarote Rio será filmado, gravado e fotografado para posterior publicação, transmissão, retransmissão, armazenagem, reprodução e/ou divulgação em televisão, cinema, rádio, internet, publicidade em geral e qualquer outro veículo de comunicação ou tipo de mídia.</li>
      <li>O organizador pode licenciar o uso dessas fotos e filmagens aos patrocinadores do evento, promover o evento, garantir a segurança do Camarote Rio e/ou fornecê-las às autoridades, caso solicitado.</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>CLASSIFICAÇÃO ETÁRIA</h3>
    <ul style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Importante: para comprovar sua maioridade, é obrigatória a apresentação de documento oficial com foto emitido pelo Governo Brasileiro (RG, passaporte ou CNH originais) ou, no caso de estrangeiros, documento oficial emitido pela autoridade governamental do país de origem, para a realização do credenciamento obrigatório.</li>
      <li>Menores acima de 5 anos devem estar acompanhados dos responsáveis legais. Para comprovação documental é obrigatória a apresentação de documento oficial com foto do menor e dos responsáveis. A compra de ingressos é obrigatória tanto para os menores acima de 5 anos quanto para os responsáveis legais.</li>
      <li>Caso haja tentativa de apresentação de documentação falsa, a organização notificará as autoridades competentes para adoção das medidas judiciais cabíveis.</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>CREDENCIAMENTO OBRIGATÓRIO NO MEETING POINT</h3>
    <ul style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Todo cliente que adquiriu o ingresso do Camarote Rio deverá comparecer ao ponto de encontro para realização do credenciamento, que será realizado no <strong>Jockey Club Brasileiro, na Gávea</strong>.</li>
      <li>No momento do credenciamento, para validação do ingresso e retirada da camisa de uso compulsório, serão necessários o comprovante de compra (e-mail ou QR Code da Ticketmaster) e um documento de identificação original com foto.</li>
      <li>Caso você compre um ingresso para terceiro, deverá transferir o ticket para o real usuário usando sua conta Ticketmaster/Quentro, impreterivelmente antes do credenciamento obrigatório.</li>
      <li>Não é possível, em hipótese alguma, a realização do processo de credenciamento no Sambódromo. Planeje-se para ir ao Meeting Point.</li>
    </ul>

    <div style={{ marginTop: 32 }}>
      <p><strong>Horário previsto de abertura do Camarote:</strong> 19h30.</p>
      <p><strong>Local:</strong> Sambódromo da Marquês de Sapucaí.</p>
      <p><strong>Endereço:</strong> R. Marquês de Sapucaí — Santo Cristo, Rio de Janeiro - RJ, CEP 20220-007.</p>
      <p><strong>Classificação:</strong> 18 anos. Menores acima de 5 anos acompanhados dos respectivos responsáveis legais.</p>
      <p><strong>Taxa de Serviço Online:</strong> Sem taxa.</p>
      <p><strong>Limite de ingressos por CPF:</strong> 04 (por dia).</p>
      <p style={{ marginTop: 16 }}><strong>Início das Vendas:</strong> 17/08/2026 às 12h00 em www.ticketmaster.com.br.</p>
      <p>Os ingressos adquiridos não poderão ter as suas datas alteradas.</p>
      <p><strong>Para compras online:</strong> parcelamento em até 6x sem juros e de 7x a 12x com juros.</p>
    </div>
  </>
);

export default function CamaroteRio() {
  return (
    <CamaroteLayout
      name="Camarote Rio"
      slug="rio"
      hero={{
        image: "https://customer-assets-39nsmqrw.emergentagent.net/job_donas-rock--8yxkcwes/artifacts/68f4706904690b2c_imgi_3_09cee35a-f1db-479b-a28a-f7e13e80032a-banner-1920x720.png",
      }}
      dates={DATES}
      info={INFO}
    />
  );
}
