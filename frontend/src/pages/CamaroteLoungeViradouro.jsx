import CamaroteLayout from "./CamaroteLayout";

const DATES = [
  { id: "lv-05-02", label: "Camarote Lounge Viradouro | 05/02/2027 · Sexta-Feira", subtitle: "Série Ouro", sector: "Setor 04 · Lugar livre",
    tickets: [{ id: "lv-05-l1", label: "Lote 1", price: 1300 }] },
  { id: "lv-06-02", label: "Camarote Lounge Viradouro | 06/02/2027 · Sábado", subtitle: "Série Ouro", sector: "Setor 04 · Lugar livre",
    tickets: [{ id: "lv-06-l1", label: "Lote 1", price: 1500 }] },
  { id: "lv-07-02", label: "Camarote Lounge Viradouro | 07/02/2027 · Domingo", subtitle: "Grupo Especial", sector: "Setor 04 · Lugar livre",
    tickets: [{ id: "lv-07-l1", label: "Lote 1", price: 2800 }] },
  { id: "lv-08-02", label: "Camarote Lounge Viradouro | 08/02/2027 · Segunda-Feira", subtitle: "Grupo Especial", sector: "Setor 04 · Lugar livre",
    tickets: [{ id: "lv-08-l1", label: "Lote 1", price: 2800 }] },
  { id: "lv-09-02", label: "Camarote Lounge Viradouro | 09/02/2027 · Terça-Feira", subtitle: "Grupo Especial", sector: "Setor 04 · Lugar livre",
    tickets: [{ id: "lv-09-l1", label: "Lote 1", price: 2800 }] },
  { id: "lv-13-02", label: "Camarote Lounge Viradouro | 13/02/2027 · Sábado Campeãs", subtitle: "Campeãs Grupo Especial", sector: "Setor 04 · Lugar livre",
    tickets: [{ id: "lv-13-l1", label: "Lote 1", price: 2800 }] },
];

const INFO = (
  <>
    <p>Viva o Carnaval do Rio de um dos pontos mais privilegiados da Marquês de Sapucaí.</p>
    <p>Localizado no <strong>Setor 04</strong> do Sambódromo, o <strong>Lounge Viradouro</strong> ocupa uma área nobre entre as <strong>frisas 19 a 29, nas filas A, B, C e D</strong>, oferecendo uma vista especial para quem deseja acompanhar de perto a grandiosidade dos desfiles.</p>
    <p>Pensado para proporcionar conforto, bem-estar e uma experiência mais exclusiva aos convidados, o espaço conta com capacidade controlada, evitando superlotação e garantindo mais comodidade durante toda a noite.</p>
    <p>Diferente de outras áreas VIP que dividem a atenção do público com shows ou performances paralelas, o Lounge Viradouro mantém o foco no verdadeiro espetáculo da Avenida: a apresentação das escolas de samba.</p>
    <p>Aqui, cada detalhe foi pensado para que você viva o maior espetáculo da Terra em sua essência, com emoção, conforto e uma experiência inesquecível na Sapucaí.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>05/02/2027 · Sexta-Feira — Grupo de Acesso / Série Ouro</h3>
    <p style={{ marginTop: 8 }}><strong>Serviços:</strong> Open food + Open bar.</p>
    <ul style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Entradas (frios, pães, pastas e salgados), 3 opções de jantar (a definir) e sobremesas (a definir).</li>
      <li>Bebidas: água, cerveja e refrigerante.</li>
    </ul>

    <h3 style={{ marginTop: 24, fontSize: 18, letterSpacing: 2 }}>06/02/2027 · Sábado — Grupo de Acesso / Série Ouro</h3>
    <p style={{ marginTop: 8 }}><strong>Serviços:</strong> Open food + Open bar.</p>
    <ul style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Entradas (frios, pães, pastas e salgados), 3 opções de jantar (a definir) e sobremesas (a definir).</li>
      <li>Bebidas: água, cerveja, refrigerante e drinks.</li>
    </ul>

    <h3 style={{ marginTop: 24, fontSize: 18, letterSpacing: 2 }}>07, 08 e 09/02/2027 — Grupo Especial</h3>
    <p style={{ marginTop: 8 }}><strong>Serviços:</strong> Open food + Open bar.</p>
    <ul style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Entradas (frios, pães, pastas e salgados), 3 opções de jantar (a definir) e sobremesas (a definir).</li>
      <li>Bebidas: água, cerveja, refrigerante, vodka, uísque e drinks.</li>
    </ul>

    <h3 style={{ marginTop: 24, fontSize: 18, letterSpacing: 2 }}>13/02/2027 · Sábado das Campeãs</h3>
    <p style={{ marginTop: 8 }}><strong>Serviços:</strong> Open food + Open bar.</p>
    <ul style={{ margin: "4px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Entradas (frios, pães, pastas e salgados), 3 opções de jantar (a definir) e sobremesas (a definir).</li>
      <li>Bebidas: água, cerveja, refrigerante, vodka, uísque e drinks.</li>
    </ul>

    <div style={{ marginTop: 32 }}>
      <p><strong>Rio de Janeiro</strong></p>
      <p><strong>Apresentação:</strong> 05, 06, 07, 08, 09 e 13 de Fevereiro de 2027.</p>
      <p><strong>Local:</strong> Sambódromo da Marquês de Sapucaí — Setor 4.</p>
      <p><strong>Endereço:</strong> Rua Marquês de Sapucaí, Santo Cristo, Rio de Janeiro — RJ, CEP 20220-007.</p>
      <p><strong>Classificação:</strong> 18 anos</p>
      <p><strong>Taxa de Serviço Online:</strong> Sem taxa.</p>
      <p><strong>Limite de ingressos por CPF:</strong> 04</p>
      <p><strong>Formas de Pagamento:</strong> cartão de crédito em até 2x sem juros, de 3x a 6x com juros ou PIX.</p>
      <p style={{ fontSize: 13, color: "#5e6473" }}>*PIX disponível para clientes nacionais.</p>
    </div>
  </>
);

export default function CamaroteLoungeViradouro() {
  return (
    <CamaroteLayout
      name="Lounge Viradouro"
      slug="lounge-viradouro"
      hero={{
        image: "https://customer-assets-39nsmqrw.emergentagent.net/job_donas-rock--8yxkcwes/artifacts/62d0cd9b518854ac_imgi_3_1df6a113-cd7b-4781-b0bf-078ca9e5f854-lounge-viradouro---1920x720.jpg",
      }}
      dates={DATES}
      info={INFO}
    />
  );
}
