import CamaroteLayout from "./CamaroteLayout";

const DATES = [
  { id: "c10-05-02", label: "Camarote Camisa 10 | 05/02/2027 · Sexta-Feira", subtitle: "Série Ouro", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "c10-05-un", label: "Lote 3", price: 1490 }] },
  { id: "c10-06-02", label: "Camarote Camisa 10 | 06/02/2027 · Sábado", subtitle: "Série Ouro", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "c10-06-un", label: "Lote 3", price: 1680 }] },
  { id: "c10-07-02", label: "Camarote Camisa 10 | 07/02/2027 · Domingo", subtitle: "Grupo Especial", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "c10-07-un", label: "Lote 3", price: 2850 }] },
  { id: "c10-08-02", label: "Camarote Camisa 10 | 08/02/2027 · Segunda-Feira", subtitle: "Grupo Especial", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "c10-08-un", label: "Lote 3", price: 2850 }] },
  { id: "c10-09-02", label: "Camarote Camisa 10 | 09/02/2027 · Terça-Feira", subtitle: "Grupo Especial", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "c10-09-un", label: "Lote 3", price: 2890 }] },
  { id: "c10-13-02", label: "Camarote Camisa 10 | 13/02/2027 · Sábado Campeãs", subtitle: "Campeãs Grupo Especial", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "c10-13-un", label: "Lote 3", price: 2990 }] },
];

const INFO = (
  <>
    <h3 style={{ fontSize: 20, letterSpacing: 2, marginTop: 0 }}>CAMAROTE CAMISA 10 · 2027</h3>
    <p style={{ fontStyle: "italic", color: "#5e6473", marginTop: 4 }}>O auge do espetáculo.</p>
    <p>Em sua 5ª edição, o <strong>Camarote Camisa 10</strong> retorna para o Carnaval 2027 reafirmando seu posicionamento como símbolo de celebração, desejo e prestígio dentro do maior espetáculo da Terra.</p>
    <p>Mais do que assistir aos desfiles, aqui você vive o Carnaval no ponto mais alto da experiência. Uma atmosfera onde exclusividade, energia, sofisticação e brasilidade se encontram no coração da avenida.</p>
    <p>Inspirado no conceito <strong>"O Espetáculo Dourado"</strong>, o Camisa 10 transforma cada noite em uma experiência intensa, vibrante e memorável, com conforto premium, serviço impecável e uma vista privilegiada da Sapucaí.</p>
    <p><strong>Garanta seu ingresso e viva o auge do Carnaval 2027.</strong></p>

    <div style={{ marginTop: 24 }}>
      <p><strong>Rio de Janeiro</strong></p>
      <p><strong>Datas:</strong> 05, 06, 07, 08, 09 e 13 de fevereiro de 2027.</p>
      <p><strong>Classificação etária:</strong> acima de 5 anos, acompanhado do responsável legal.</p>
      <p><strong>Formas de pagamento:</strong> Pix ou cartão de crédito. Até 2x sem juros. De 3x a 10x com juros.</p>
    </div>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>EXPERIÊNCIAS</h3>
    <ul style={{ margin: "8px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Vista privilegiada da Sapucaí em uma experiência premium.</li>
      <li>Open bar premium.</li>
      <li>Open food.</li>
      <li>Transfer ida e volta.</li>
      <li>Meeting Point exclusivo.</li>
      <li>Espaço Beauty.</li>
      <li>Chapelaria.</li>
      <li>Wi-Fi.</li>
      <li>Camisetas oficiais customizáveis.</li>
      <li>Grandes atrações e DJs.</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>PROGRAMAÇÃO</h3>
    <p style={{ marginTop: 12 }}>A programação oficial do Camarote Camisa 10 2027 será divulgada em breve.</p>
    <p>Acompanhe todas as novidades através dos canais oficiais: <strong>@camarotecamisa10</strong>.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>OUTRAS INFORMAÇÕES</h3>
    <div style={{ marginTop: 12, fontSize: 14 }}>
      <p>Ao adquirir o ingresso, o consumidor autoriza automaticamente a utilização de sua imagem em materiais institucionais, promocionais e publicitários do Camarote Camisa 10 e de seus patrocinadores.</p>
      <p>Os ingressos para compras online serão disponibilizados exclusivamente em formato digital.</p>
      <p>Mais informações e regulamento completo serão divulgados em breve.</p>
    </div>

    <div style={{ marginTop: 24 }}>
      <p><strong>Rio de Janeiro</strong></p>
      <p><strong>Apresentação:</strong> 05, 06, 07, 08, 09 e 13 de fevereiro de 2027.</p>
      <p><strong>Horário previsto de abertura do Camarote:</strong> 19h00</p>
      <p><strong>Local:</strong> Sambódromo da Marquês de Sapucaí</p>
      <p><strong>Endereço:</strong> R. Marquês de Sapucaí — Santo Cristo, Rio de Janeiro — RJ, 20220-007.</p>
      <p><strong>Taxa de Serviço Online:</strong> Sem taxa.</p>
      <p><strong>Limite de ingressos por CPF:</strong> 04</p>
      <p><strong>Para compras online:</strong> parcelamento em até 2x sem juros ou de 3x a 10x com juros e Pix.</p>
    </div>
  </>
);

export default function CamaroteCamisa10() {
  return (
    <CamaroteLayout
      name="Camisa 10"
      slug="camisa-10"
      hero={{
        image: "https://customer-assets-39nsmqrw.emergentagent.net/job_donas-rock--8yxkcwes/artifacts/4cdc69a6ac51a504_imgi_3_8be3affa-6bb2-4baa-92d8-b0c1bc1bca6a-img4569.png",
      }}
      dates={DATES}
      info={INFO}
    />
  );
}
