import CamaroteLayout from "./CamaroteLayout";

const DATES = [
  { id: "ft-ens-23-01", label: "Ensaios Técnicos | Folia Tropical | 23/01 (Sábado)", subtitle: "Ensaio Técnico", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "ft-ens-23-un", label: "Inteira | Lote 2", price: 300 }] },
  { id: "ft-ens-24-01", label: "Ensaios Técnicos | Folia Tropical | 24/01 (Domingo)", subtitle: "Ensaio Técnico", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "ft-ens-24-un", label: "Inteira | Lote 1", price: 260 }] },
  { id: "ft-ens-30-01", label: "Ensaios Técnicos | Folia Tropical | 30/01 (Sábado)", subtitle: "Ensaio Técnico", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "ft-ens-30-un", label: "Inteira | Lote 1", price: 280 }] },
  { id: "ft-ens-31-01", label: "Ensaios Técnicos | Folia Tropical | 31/01 (Domingo)", subtitle: "Ensaio Técnico", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "ft-ens-31-un", label: "Inteira | Lote 1", price: 280 }] },
  { id: "ft-06-02", label: "Camarote Folia Tropical | 06/02/2027 · Sábado", subtitle: "Série Ouro", sector: "Setor 08 · Lugar livre",
    tickets: [
      { id: "ft-06-l3", label: "Lote 3", price: 2180 },
      { id: "ft-06-mi", label: "Mirante Folia | Ingresso Especial", price: 4180 },
    ] },
  { id: "ft-07-02", label: "Camarote Folia Tropical | 07/02/2027 · Domingo", subtitle: "Grupo Especial", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "ft-07-l2", label: "Lote 2", price: 3580 }] },
  { id: "ft-08-02", label: "Camarote Folia Tropical | 08/02/2027 · Segunda-Feira", subtitle: "Grupo Especial", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "ft-08-l3", label: "Lote 3", price: 3780 }] },
  { id: "ft-09-02", label: "Camarote Folia Tropical | 09/02/2027 · Terça-Feira", subtitle: "Grupo Especial", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "ft-09-l4", label: "Lote 4", price: 3980 }] },
  { id: "ft-13-02", label: "Camarote Folia Tropical | 13/02/2027 · Sábado Campeãs", subtitle: "Campeãs Grupo Especial", sector: "Setor 08 · Lugar livre",
    tickets: [{ id: "ft-13-l3", label: "Lote 3", price: 3980 }] },
];

const INFO = (
  <>
    <h3 style={{ fontSize: 22, letterSpacing: 2, marginTop: 0 }}>FOLIA TROPICAL · Carnaval 2027</h3>
    <p style={{ color: "#5e6473", marginTop: 4 }}><strong>6, 7, 8, 9 e 13 de Fevereiro de 2027</strong></p>

    <p>Há 15 anos celebrando a Sapucaí, o <strong>Folia Tropical</strong> chega em 2027 consolidado como um dos camarotes mais emblemáticos do Carnaval carioca, reconhecido por sua brasilidade, hospitalidade e conforto, e por viver os desfiles com o respeito e a emoção que a avenida merece.</p>
    <p>Um espaço autêntico que oferece uma experiência completa, com shows de grandes nomes da música brasileira, gastronomia de alto nível e múltiplos ambientes distribuídos em três níveis, no <strong>Setor 8 Especial</strong>, de frente ao recuo da bateria, onde a sensação é de estar dentro do desfile.</p>
    <p>Mais do que um camarote, o Folia é um ponto de encontro para quem deseja celebrar o Carnaval com a melhor energia. E, com orgulho, foi também o <strong>pioneiro em acessibilidade na Sapucaí</strong>, oferecendo estrutura para cadeirantes, intérpretes de Libras e um ambiente verdadeiramente plural e inclusivo.</p>

    <div style={{ marginTop: 24 }}>
      <p><strong>Horário de Abertura do Camarote:</strong> Em breve mais informações.</p>
      <p><strong>Local:</strong> Sambódromo da Marquês de Sapucaí — Setor 08</p>
      <p><strong>Taxa de Serviço Online:</strong> Sem taxa.</p>
      <p><strong>Limite de ingressos por CPF (por dia):</strong> 04</p>
      <p><strong>Formas de Pagamento:</strong> Pix à vista e cartões de crédito em 4x sem juros ou até 10x com juros.</p>
    </div>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>SERVIÇOS INCLUSOS</h3>
    <ul style={{ margin: "8px 0 0 0", paddingLeft: 20, lineHeight: 1.9 }}>
      <li>Três níveis de ambientes totalmente climatizados, com banheiros em todos os andares, celebrando a cultura brasileira.</li>
      <li>Gastronomia all inclusive assinada por chefs de prestígio, com o melhor da culinária brasileira, opções variadas (incluindo pratos vegetarianos) e serviço contínuo do anoitecer ao café da manhã, com reposição constante.</li>
      <li>Open Bar com coquetéis autorais e destilados selecionados.</li>
      <li>Transfer serviço de ida e volta a partir de pontos estratégicos na Zona Sul e Zona Oeste em todos os dias de desfile.</li>
      <li>Espaço Zen com massagens relaxantes para recarregar energias entre um desfile e outro.</li>
      <li>Camisa oficial em colaboração com artistas, disponível em mais de 5 cores, com ponto exclusivo para personalização.</li>
      <li>Credenciamento: nossos clientes são recebidos com música, bebidas e ativações em um espaço para celebrar no Clube Monte Líbano, Leblon (em breve mais informações).</li>
      <li>Acessibilidade com espaços reservados, elevador, entradas e banheiros adaptados. Todos os shows contam com intérpretes de Libras, reforçando o compromisso do Folia com a inclusão.</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>23, 24, 30 e 31 de Janeiro · Ensaio Técnico</h3>
    <p style={{ marginTop: 12 }}>Antes do Carnaval acontecer, ele já começa a ser contado. Aqui você sente o clima mais pulsante do Setor 8, em frente ao recuo da bateria, entre música, encontros e a energia que só a Sapucaí tem.</p>
    <p>É o convite para o seu primeiro contato com o nosso manifesto, com o nosso jeito de viver o Carnaval, no seu tempo, no seu ritmo, no coração da Avenida.</p>
    <p><strong>A venda oficial para os ensaios técnicos do Carnaval 2027 já começou!</strong></p>
    <ul style={{ margin: "8px 0 0 0", paddingLeft: 20, lineHeight: 1.9, fontSize: 14 }}>
      <li>Abertura do Camarote: Em breve. Horários e datas sujeitos a alteração conforme cronograma oficial do evento.</li>
      <li>Escolas por dia: Em breve todas as definições.</li>
      <li>Importante: não é permitida a entrada com comidas ou bebidas; teremos venda no local.</li>
      <li>Este evento não conta com o serviço all inclusive (camisa, transfer e open bar) dos dias de desfile.</li>
      <li>A melhor forma de chegar é pelo Metrô Praça Onze.</li>
    </ul>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>ESCOLAS DO GRUPO ESPECIAL</h3>
    <div style={{ marginTop: 12, columns: 2, columnGap: 36 }}>
      <p>Viradouro</p>
      <p>Imperatriz Leopoldinense</p>
      <p>Grande Rio</p>
      <p>Mocidade</p>
      <p>Mangueira</p>
      <p>Unidos da Tijuca</p>
      <p>Vila Isabel</p>
      <p>Salgueiro</p>
      <p>Paraíso do Tuiuti</p>
      <p>Portela</p>
    </div>
    <p style={{ marginTop: 10, fontSize: 14, color: "#5e6473" }}>Atrações da Sapucaí: Lavagem da Passarela · Escolas de Samba Mirins.</p>

    <h3 style={{ marginTop: 32, fontSize: 18, letterSpacing: 2 }}>REGULAMENTOS</h3>
    <p style={{ marginTop: 12, fontSize: 14 }}><strong>Termo de Uso de Imagem —</strong> Ao adquirir o ingresso, o consumidor aceita a utilização de sua imagem nos meios de comunicação do Folia Tropical (Instagram, Facebook, YouTube e outros) para divulgação do evento, em território nacional e internacional. O evento será registrado em foto e vídeo para posterior publicação, transmissão e divulgação em diversas mídias. O organizador poderá licenciar o uso dessas imagens aos patrocinadores e fornecê-las às autoridades competentes, se necessário, para promover o evento e garantir a segurança.</p>
    <p style={{ fontSize: 14 }}><strong>Proibida a violação da logo do Folia Tropical —</strong> É terminantemente proibida qualquer violação ou alteração na logo CAMAROTE FOLIA TROPICAL. Sendo necessário o uso da LOGO em alguma parte da customização da roupa, a organização reserva o direito de impedir a entrada em caso de não observação dessas regras.</p>
    <p style={{ fontSize: 14 }}><strong>Uso de Dados Pessoais —</strong> Os dados pessoais fornecidos serão utilizados para comunicação relacionada ao evento, realização do credenciamento e controle de acesso. Ao adquirir o ingresso, o cliente concorda que seus dados poderão ser compartilhados com a LIESA e a Ticketmaster para fins operacionais e de segurança do evento.</p>
    <p style={{ fontSize: 14 }}><strong>Menores de idade —</strong> A organização oficial do carnaval autoriza a entrada no sambódromo para crianças a partir de 5 anos de idade e para jovens menores de 18 anos acompanhados dos responsáveis legais ou maiores de idade, portando declaração assinada a próprio punho e cópia do RG dos pais autorizando a presença do menor. Os responsáveis deverão permanecer no local do evento enquanto o menor estiver presente. Essa declaração deve estar em posse e de fácil acesso durante toda a duração do evento, pois poderá acontecer fiscalização pelo Juizado de Menores.</p>
    <p style={{ fontSize: 14 }}><strong>Regras LIESA —</strong> O cliente poderá ser removido do evento caso acesse ou permaneça em áreas sem a devida credencial ou tente ultrapassar limites não autorizados, como a pista de desfile.</p>

    <div style={{ marginTop: 24, fontSize: 14 }}>
      <p><strong>Mais informações:</strong> foliatropical.com.br</p>
      <p><strong>WhatsApp:</strong> (21) 99311-5550</p>
      <p><strong>Instagram:</strong> @foliatropical</p>
      <p><strong>YouTube:</strong> @FoliaTropical</p>
      <p><strong>Dúvidas:</strong> foliatropical.com.br/duvidas</p>
      <p><strong>E-mail:</strong> atendimento@foliatropical.com.br</p>
      <p style={{ marginTop: 12 }}>Acompanhe a programação completa nesta plataforma e em nossas redes sociais.</p>
    </div>
  </>
);

export default function CamaroteFoliaTropical() {
  return (
    <CamaroteLayout
      name="Folia Tropical"
      slug="folia-tropical"
      hero={{
        image: "https://customer-assets-39nsmqrw.emergentagent.net/job_donas-rock--8yxkcwes/artifacts/d729313c6143c75d_imgi_3_77471a33-cc91-4783-b4f3-6960ea2ffb23-foliatropicalcamarote2027horizontal.jpg",
      }}
      dates={DATES}
      info={INFO}
    />
  );
}
