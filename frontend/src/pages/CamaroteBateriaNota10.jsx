import CamaroteLayout from "./CamaroteLayout";

const DATES = [
  { id: "b10-05-02", label: "05/02 | Sexta-Feira (Grupo Ouro)", subtitle: "Grupo Ouro", sector: "Setor 03 · Lugar livre",
    tickets: [{ id: "b10-05-l1", label: "Lote 1", price: 1400 }] },
  { id: "b10-06-02", label: "06/02 | Sábado (Grupo Ouro)", subtitle: "Grupo Ouro", sector: "Setor 03 · Lugar livre",
    tickets: [{ id: "b10-06-l1", label: "Lote 1", price: 1550 }] },
  { id: "b10-07-02", label: "07/02 | Domingo (Grupo Especial)", subtitle: "Grupo Especial", sector: "Setor 03 · Lugar livre",
    tickets: [
      { id: "b10-07-bf", label: "Promocional Black Friday", price: 2800 },
      { id: "b10-07-l2", label: "Lote 2", price: 2980 },
    ] },
  { id: "b10-08-02", label: "08/02 | Segunda-Feira (Grupo Especial)", subtitle: "Grupo Especial", sector: "Setor 03 · Lugar livre",
    tickets: [
      { id: "b10-08-bf", label: "Promocional Black Friday", price: 2800 },
      { id: "b10-08-l2", label: "Lote 2", price: 2980 },
    ] },
  { id: "b10-09-02", label: "09/02 | Terça-Feira (Grupo Especial)", subtitle: "Grupo Especial", sector: "Setor 03 · Lugar livre",
    tickets: [
      { id: "b10-09-bf", label: "Promocional Black Friday", price: 2950 },
      { id: "b10-09-l2", label: "Lote 2", price: 3190 },
    ] },
  { id: "b10-13-02", label: "13/02 | Sábado (Desfile Campeãs)", subtitle: "Campeãs Grupo Especial", sector: "Setor 03 · Lugar livre",
    tickets: [
      { id: "b10-13-bf", label: "Promocional Black Friday", price: 2950 },
      { id: "b10-13-l2", label: "Lote 2", price: 3190 },
    ] },
];

const INFO = (
  <>
    <h3 style={{ marginTop: 0, fontSize: 18, letterSpacing: 2 }}>CAMAROTE BATERIA NOTA 10 — CARNAVAL 2027</h3>
    <p><strong>Economize 10% no seu ingresso!</strong> Garanta sua experiência no Camarote Bateria Nota 10 – Carnaval 2027 com <strong>10% de desconto no pagamento à vista via PIX</strong>. Escolha sua noite e aproveite o desconto.</p>
    <p><strong>É mais feliz quem samba.</strong></p>
    <p>O Camarote Bateria Nota 10 chega ao Carnaval 2027 com uma novidade: <strong>nova localização na Marquês de Sapucaí</strong>. Agora instalado no <strong>Setor 3 do Sambódromo</strong>, o espaço proporciona ao público uma experiência ainda mais próxima dos primeiros momentos do desfile e, principalmente, da entrada das baterias na Avenida.</p>
    <p>A mudança posiciona o camarote em um ponto estratégico da Sapucaí: bem onde a comissão de frente inicia sua apresentação, mestre-sala e porta-bandeira ganham vida, e as baterias entram na Avenida antes de seguir em direção ao recuo.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>UMA NOVA PERSPECTIVA DA SAPUCAÍ</h3>
    <p>No Setor 3, o público poderá acompanhar de perto momentos marcantes do desfile:</p>
    <ul style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li><strong>Entrada da bateria</strong> — acompanhe a chegada das baterias à Sapucaí e sua passagem diante do camarote;</li>
      <li><strong>Início do desfile</strong> — veja de perto a comissão de frente, o mestre-sala, a porta-bandeira e os primeiros setores de cada escola;</li>
      <li><strong>Proximidade do recuo</strong> — permaneça próximo à bateria durante um dos momentos de maior energia do desfile;</li>
      <li><strong>Visão privilegiada</strong> — uma perspectiva diferente para acompanhar toda a intensidade da Avenida.</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>ESTRUTURA</h3>
    <p>O Camarote Bateria Nota 10 conta com <strong>três pavimentos e lounge</strong>, além de uma estrutura completa para receber o público. A experiência inclui:</p>
    <ul style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Open Bar;</li>
      <li>Gastronomia / Open Food;</li>
      <li>Transfer;</li>
      <li>Segurança.</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>DATAS E LOCALIZAÇÃO</h3>
    <p>O camarote funcionará nos dias <strong>05, 06, 07, 08, 09 e 13 de fevereiro de 2027</strong>, no Sambódromo da Marquês de Sapucaí — Setor 3. O horário de abertura será divulgado em breve. Informações sobre transfer, horários e credenciamento serão anunciadas posteriormente nos canais oficiais do Camarote Bateria Nota 10 e da Samba Ipanema.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>INGRESSOS</h3>
    <p>As compras online podem ser feitas <strong>em até 10x sem juros</strong> ou via <strong>PIX à vista</strong>. Grupos acima da quantidade permitida no site devem entrar em contato pelo telefone <strong>(21) 2523-2888</strong> ou pelo e-mail <strong>sambaipanema@sambaipanema.com.br</strong>.</p>
    <p><strong>Classificação etária:</strong> maiores de 5 anos, acompanhados do responsável legal.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>SERVIÇO</h3>
    <div>
      <p><strong>Camarote Bateria Nota 10 — Carnaval 2027</strong></p>
      <p><strong>Datas:</strong> 05, 06, 07, 08, 09 e 13 de fevereiro de 2027.</p>
      <p><strong>Local:</strong> Sambódromo da Marquês de Sapucaí — Setor 3.</p>
      <p><strong>Horário:</strong> a divulgar.</p>
      <p><strong>Site:</strong> www.sambaipanema.com.br</p>
      <p><strong>Instagram:</strong> @camarotebaterianota10 | @sambaipanema</p>
      <p><strong>Telefone:</strong> (21) 2523-2888</p>
      <p><strong>E-mail:</strong> sambaipanema@sambaipanema.com.br</p>
    </div>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>AUTORIZAÇÃO DE USO DE IMAGEM</h3>
    <p>Ao adquirir o ingresso, o consumidor autoriza a utilização de sua imagem nos meios de comunicação do Camarote Bateria Nota 10, da Samba Ipanema e de seus respectivos patrocinadores. O evento poderá ser registrado em foto e vídeo para posterior publicação, transmissão e divulgação em diferentes mídias, nacionais e internacionais.</p>
    <p><em>Camarote Bateria Nota 10. É mais feliz quem samba.</em></p>

    <div style={{ marginTop: 32 }}>
      <p><strong>Classificação:</strong> 18 anos.</p>
      <p><strong>Taxa de Serviço Online:</strong> Não há.</p>
      <p><strong>Limite de ingressos por CPF:</strong> 04 (por dia).</p>
      <p><strong>Para compras online:</strong> 10x sem juros.</p>
    </div>
  </>
);

export default function CamaroteBateriaNota10() {
  return (
    <CamaroteLayout
      name="Camarote Bateria Nota 10"
      slug="bateria-nota-10"
      hero={{
        image: "https://customer-assets-39nsmqrw.emergentagent.net/job_donas-rock--8yxkcwes/artifacts/222bb60b0e3b9fa6_imgi_3_dd5534c6-1a25-487e-a7a4-9115f07583e2-b101920-1.png",
      }}
      dates={DATES}
      info={INFO}
    />
  );
}
