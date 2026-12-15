import CamaroteLayout from "./CamaroteLayout";

const DATES = [
  { id: "lc-ens-30-01", label: "Ensaios Técnicos | Lounge Carioca | 30/01 (Sábado)", subtitle: "Ensaio Técnico", sector: "Setor 07 · Lugar livre",
    tickets: [{ id: "lc-ens-30-un", label: "Lote 1", price: 350 }] },
  { id: "lc-ens-31-01", label: "Ensaios Técnicos | Lounge Carioca | 31/01 (Domingo)", subtitle: "Ensaio Técnico", sector: "Setor 07 · Lugar livre",
    tickets: [{ id: "lc-ens-31-un", label: "Lote 1", price: 350 }] },
  { id: "lc-05-02", label: "Camarote Lounge Carioca | 05/02/2027 · Sexta-Feira", subtitle: "Série Ouro", sector: "Setor 07 · Lugar livre",
    tickets: [
      { id: "lc-05-bf", label: "Promocional Black Friday", price: 1431 },
      { id: "lc-05-l2", label: "Lote 2", price: 1590 },
    ] },
  { id: "lc-06-02", label: "Camarote Lounge Carioca | 06/02/2027 · Sábado", subtitle: "Série Ouro", sector: "Setor 07 · Lugar livre",
    tickets: [{ id: "lc-06-l2", label: "Lote 2", price: 1890 }] },
  { id: "lc-07-02", label: "Camarote Lounge Carioca | 07/02/2027 · Domingo", subtitle: "Grupo Especial", sector: "Setor 07 · Lugar livre",
    tickets: [
      { id: "lc-07-bf", label: "Promocional Black Friday", price: 2371.5 },
      { id: "lc-07-l1", label: "Lote 1", price: 2790 },
    ] },
  { id: "lc-08-02", label: "Camarote Lounge Carioca | 08/02/2027 · Segunda-Feira", subtitle: "Grupo Especial", sector: "Setor 07 · Lugar livre",
    tickets: [
      { id: "lc-08-l2", label: "Lote 2", price: 3090 },
      { id: "lc-08-bf", label: "Promocional Black Friday", price: 2511 },
    ] },
  { id: "lc-09-02", label: "Camarote Lounge Carioca | 09/02/2027 · Terça-Feira", subtitle: "Grupo Especial", sector: "Setor 07 · Lugar livre",
    tickets: [{ id: "lc-09-l3", label: "Lote 3", price: 3290 }] },
  { id: "lc-13-02", label: "Camarote Lounge Carioca | 13/02/2027 · Sábado Campeãs", subtitle: "Campeãs Grupo Especial", sector: "Setor 07 · Lugar livre",
    tickets: [{ id: "lc-13-l4", label: "Lote 4", price: 3590 }] },
];

const INFO = (
  <>
    <h3 style={{ fontSize: 20, letterSpacing: 2, marginTop: 0 }}>CAMAROTE LOUNGE CARIOCA · RIO CARNAVAL 2027</h3>
    <p>Estamos no <strong>Setor 7</strong>, a melhor localização da Sapucaí, no meio da avenida. Dois andares, três confortáveis ambientes e lounge de frisas integrado ao camarote, tudo isso à sua disposição para você curtir de perto, sentindo toda a emoção do Carnaval Carioca.</p>
    <p>O Lounge Carioca oferece aos seus foliões uma experiência única, com <strong>Open Bar Premium, Open Food, Espaço Beauty, SPA, Transfer em todos os dias, shows</strong> e diversas outras facilidades. Muito conforto, segurança e qualidade, para que você curta conosco um Carnaval <strong>INESQUECÍVEL!</strong></p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>ABERTURA DE VENDAS — VALORES*</h3>
    <ul style={{ margin: "8px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>SEXTA (05/02) — R$ 1.590,00</li>
      <li>SÁBADO (06/02) — R$ 1.890,00</li>
      <li>DOMINGO (07/02) — R$ 2.790,00</li>
      <li>SEGUNDA (08/02) — R$ 3.090,00</li>
      <li>TERÇA (09/02) — R$ 3.290,00</li>
      <li>CAMPEÃS (13/02) — R$ 3.590,00</li>
    </ul>
    <p style={{ fontSize: 13, color: "#5e6473", marginTop: 6 }}>*Valores sujeitos a alteração conforme disponibilidade de lotes.</p>

    <div style={{ marginTop: 24 }}>
      <p><strong>Rio de Janeiro</strong></p>
      <p><strong>Datas:</strong> 05, 06, 07, 08, 09 e 13 de fevereiro de 2027.</p>
      <p><strong>Horário previsto de abertura do Camarote:</strong> 20h00</p>
      <p><strong>Local:</strong> Sambódromo da Marquês de Sapucaí.</p>
      <p><strong>Endereço:</strong> R. Marquês de Sapucaí — Santo Cristo, Rio de Janeiro — RJ, 20220-007.</p>
      <p><strong>Classificação:</strong> Crianças a partir de 05 anos, portando ingresso e devidamente acompanhadas pelo responsável legal.</p>
      <p><strong>Taxa de Serviço Online:</strong> Não há.</p>
      <p><strong>Limite de ingressos por CPF:</strong> 06 (por dia).</p>
      <p><strong>Para compras online:</strong> parcelamento em até 2x sem juros e de 3x a 10x com juros.</p>
      <p><strong>Grupos:</strong> Acima da quantidade permitida no site — 21 2147-4007 ou vendas@loungecarioca.com.br.</p>
    </div>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>FORMAS DE PAGAMENTO E PARCELAMENTO</h3>
    <ul style={{ margin: "8px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>PIX</li>
      <li>Crédito em até 2x sem juros ou até 10x com juros da operadora.</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>SERVIÇOS</h3>
    <ul style={{ margin: "8px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Buffet Completo</li>
      <li>Open Bar Premium</li>
      <li>Beauty Center</li>
      <li>SPA com massagens relaxantes</li>
      <li>Transfer in/out para todos os dias de desfile</li>
      <li>Customização de camisas</li>
      <li>Chapelaria</li>
      <li>Toaletes em todos os níveis</li>
      <li>DJ's, Shows e Atrações</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>O EVENTO / PROGRAMAÇÃO</h3>
    <div style={{ marginTop: 12 }}>
      <p><strong>• SEXTA-FEIRA, 05/02/2027:</strong><br/>Desfiles das escolas de samba da Série Ouro + Shows, DJ's e apresentações.</p>
      <p><strong>• SÁBADO, 06/02/2027:</strong><br/>Desfiles das escolas de samba da Série Ouro + Shows, DJ's e apresentações.</p>
      <p><strong>• DOMINGO, 07/02/2027:</strong><br/>Desfiles das escolas de samba do Grupo Especial + Shows, DJ's e apresentações.</p>
      <p><strong>• SEGUNDA-FEIRA, 08/02/2027:</strong><br/>Desfiles das escolas de samba do Grupo Especial + Shows, DJ's e apresentações.</p>
      <p><strong>• TERÇA-FEIRA, 09/02/2027:</strong><br/>Desfiles das escolas de samba do Grupo Especial + Shows, DJ's e apresentações.</p>
      <p><strong>• SÁBADO DAS CAMPEÃS, 13/02/2027:</strong><br/>Neste dia, desfilarão as 6 melhores escolas colocadas na apuração de votos + Shows, DJ's e apresentações.</p>
    </div>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>TRANSFER</h3>
    <p style={{ marginTop: 12 }}>Local e horário a definir. Divulgaremos posteriormente através das nossas plataformas digitais.</p>

    <h3 style={{ marginTop: 24, fontSize: 18, letterSpacing: 2 }}>CREDENCIAMENTO</h3>
    <p style={{ marginTop: 12 }}>O período de credenciamento será informado em breve em nossas redes sociais. Local: a definir.</p>

    <h3 style={{ marginTop: 24, fontSize: 18, letterSpacing: 2 }}>CAMISA</h3>
    <div style={{ marginTop: 12, fontSize: 14 }}>
      <p>O uso da camisa para a entrada e permanência no camarote é obrigatório.</p>
      <p>O período de retirada dos kits será informado em breve em nossas redes sociais.</p>
      <p>A camisa poderá ser customizada conforme modelos disponíveis no local.</p>
      <p>A marca do Camarote Lounge Carioca não deve ser cortada ou tampada.</p>
      <p>Após o momento em que o cliente retira os seus itens obrigatórios, a responsabilidade é integralmente dele sobre perda, roubo, furto ou extravios.</p>
    </div>

    <h3 style={{ marginTop: 24, fontSize: 18, letterSpacing: 2 }}>HORÁRIOS</h3>
    <p style={{ marginTop: 12 }}>Em breve divulgaremos todos os horários em nossas plataformas digitais.</p>

    <h3 style={{ marginTop: 24, fontSize: 18, letterSpacing: 2 }}>AUTORIZAÇÃO DO USO DE IMAGEM</h3>
    <p style={{ marginTop: 12, fontSize: 14 }}>Ao adquirir o ingresso, o consumidor aceita automaticamente a utilização de sua imagem nos meios de comunicação do Camarote Lounge Carioca e de seus respectivos patrocinadores. O evento será registrado em foto e vídeo para posterior publicação, transmissão e divulgação em diversas mídias, nacionais e internacionais.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>ENSAIOS TÉCNICOS 2027 · 30/01 e 31/01</h3>
    <ul style={{ margin: "8px 0 0 0", paddingLeft: 20, lineHeight: 1.9, fontSize: 14 }}>
      <li>Abertura do camarote: 30 minutos antes do PRIMEIRO desfile e término ao final da última escola.</li>
      <li>Open Bar: água, refrigerante, chope, caipirinha, caipvodka e gin tônica.</li>
      <li>Opcional: alimentação à parte — fast food, aperitivos e demais opções serão comercializadas separadamente, não estando inclusas no valor do ingresso.</li>
      <li>Camisas: não haverá necessidade de utilização de camisa específica para acesso ou participação nos ensaios técnicos.</li>
      <li>Transfer: não haverá serviço de transfer nos ensaios técnicos. O deslocamento é de responsabilidade de cada convidado.</li>
      <li>Acesso ao evento: entrada realizada através do sistema de ingresso facial da Ticketmaster (a confirmar).</li>
    </ul>
  </>
);

export default function CamaroteLoungeCarioca() {
  return (
    <CamaroteLayout
      name="Lounge Carioca"
      slug="lounge-carioca"
      hero={{
        image: "https://customer-assets-39nsmqrw.emergentagent.net/job_donas-rock--8yxkcwes/artifacts/9601594519dfff67_imgi_3_a7fbed68-e2a2-4741-8614-a97214066ece-1920-x-720-full-banner-ticketmaster.jpg-1.jpg",
      }}
      dates={DATES}
      info={INFO}
    />
  );
}
