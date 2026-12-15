import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CalendarDays, MapPin, Minus, Plus, Tag, ChevronLeft, ChevronDown } from "lucide-react";
import { useCart } from "../context/CartContext";

const BRL = (n) => "R$ " + Number(n).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const VENUE_SLUG = "camarote-alanis";
const VENUE = "Nubank Parque — São Paulo";
const DAY = "18/11/2027 · 20:30";
const MAX_QTY = 6;

const SECTORS = [
  { key: "pista-premium", name: "Pista Premium", price: 1294, color: "#1f8a70", desc: "Pista com vista privilegiada, ao lado do palco." },
  { key: "hot-seat-leste", name: "Hot Seat Leste", price: 1294, color: "#7a4a12", desc: "Área elevada, lado leste do gramado." },
  { key: "hot-seat-oeste", name: "Hot Seat Oeste", price: 1294, color: "#7a4a12", desc: "Área elevada, lado oeste do gramado." },
  { key: "cadeira-inferior", name: "Cadeira Inferior", price: 904, color: "#ef6c2f", desc: "Arquibancada inferior, assento numerado." },
  { key: "pista", name: "Pista", price: 774, color: "#b3112e", desc: "Gramado, lugar livre." },
  { key: "cadeira-superior", name: "Cadeira Superior", price: 644, color: "#4b1f6f", desc: "Arquibancada superior, assento numerado." },
];

const KINDS = [
  { key: "meia-estudante", label: "Meia Estudante", factor: 0.5 },
  { key: "meia-pcd", label: "Meia PCD", factor: 0.5 },
  { key: "meia-idoso", label: "Meia Idoso", factor: 0.5 },
  { key: "meia-aposentado", label: "Meia Aposentado", factor: 0.5 },
  { key: "meia-professor", label: "Meia Professor", factor: 0.5 },
  { key: "meia-jovem", label: "Meia Jovem Baixa Renda", factor: 0.5 },
  { key: "inteira", label: "Inteira", factor: 1 },
];

const TICKETS = SECTORS.flatMap((s) =>
  KINDS.map((k) => ({
    id: `alanis-${s.key}-${k.key}`,
    sector: s.name,
    label: k.label,
    price: Math.round(s.price * k.factor * 100) / 100,
  }))
);

const cartSignature = (list) =>
  (list || [])
    .map((it) => `${it.venueSlug || ""}|${it.ticketId || it.ticket || ""}|${it.qty || 0}|${it.unit || 0}`)
    .sort()
    .join(";");

const css = `
.al-page{min-height:100vh;background:#f2f4f8;font-family:"Helvetica Neue",Arial,sans-serif;color:#1b2238}
.al-head{background:#262a6b;color:#fff}
.al-head-in{max-width:1180px;margin:0 auto;padding:14px 24px;display:flex;align-items:center;justify-content:space-between;gap:16px}
.al-head a{color:#fff;text-decoration:none}
.al-back{display:inline-flex;align-items:center;gap:4px;font-size:14px;opacity:.9}
.al-hero{background:#263a52 center/cover no-repeat;aspect-ratio:1240/480;width:100%;max-width:1240px;margin:0 auto}.al-herobg{background:#263a52}
.al-wrap{max-width:1180px;margin:0 auto;padding:0 24px 170px}
.al-title{padding:28px 0 8px}
.al-title h1{margin:0;font-size:30px;font-weight:800;letter-spacing:.2px}
.al-meta{display:flex;flex-wrap:wrap;gap:8px 28px;margin-top:10px;font-size:15px;color:#4a5568}
.al-meta span{display:inline-flex;align-items:center;gap:8px}
.al-h2{font-size:20px;font-weight:800;margin:30px 0 4px}
.al-sub{font-size:14px;color:#5b6475;margin:0 0 18px}
.al-card{background:#fff;border-radius:10px;box-shadow:0 1px 3px rgba(20,30,60,.08);padding:0;margin-bottom:12px;border-left:6px solid var(--c);overflow:hidden}
.al-head-btn{width:100%;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 24px;background:transparent;border:0;text-align:left;cursor:pointer;font-family:inherit;color:inherit}
.al-head-btn:hover{background:#fafbfd}
.al-head-side{display:flex;align-items:center;gap:16px;flex-shrink:0}
.al-badge{background:#fff4d6;color:#8a5a00;font-size:12.5px;font-weight:700;padding:5px 10px;border-radius:999px}
.al-chev{transition:transform .2s ease;color:#5b6475}
.is-open .al-chev{transform:rotate(180deg)}
.al-rows{padding:4px 24px 14px;border-top:1px solid #eceef3;animation:al-down .18s ease}
@keyframes al-down{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.al-card.has-qty{box-shadow:0 0 0 2px #ffb400,0 4px 14px rgba(255,180,0,.18)}
.al-sec-name{font-size:19px;font-weight:800;line-height:1.25;text-transform:uppercase}
.al-sec-desc{font-size:13px;color:#667085;margin-top:6px;line-height:1.5}
.al-sec-from{font-size:12.5px;color:#667085}
.al-sec-from b{color:#1b2238;font-size:15px}
.al-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid #eceef3}
.al-row:last-child{border-bottom:0}
.al-kind{display:flex;align-items:center;gap:8px;min-width:0;font-size:15px;color:#4b5565;text-transform:uppercase;letter-spacing:.2px}
.al-row.is-inteira .al-kind{color:#1b2238;font-weight:700}
.al-right{display:flex;align-items:center;gap:22px}
.al-price{font-size:15px;font-weight:800;min-width:96px;text-align:right}
.al-step{display:flex;align-items:center;gap:10px}
.al-btn{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;cursor:pointer;transition:transform .12s ease,background-color .15s ease,opacity .15s ease}
.al-btn:active{transform:scale(.94)}
.al-minus{background:#fff;border:1.5px solid #9aa3b2;color:#5b6475}
.al-minus:disabled{opacity:.4;cursor:default}
.al-plus{background:#ffb400;border:0;color:#fff}
.al-plus:hover{background:#f5a800}
.al-plus:disabled{background:#e9d9a8;cursor:default}
.al-qty{min-width:22px;text-align:center;font-size:18px;color:#4b5565}
.al-qty.on{color:#1b2238;font-weight:800}
.al-info{background:#fff;border-radius:10px;box-shadow:0 1px 3px rgba(20,30,60,.08);padding:26px 28px;display:grid;grid-template-columns:320px 1fr;gap:28px;margin-top:34px}
.al-info img{width:100%;border-radius:8px;display:block}
.al-info h3{margin:0 0 10px;font-size:17px}
.al-info p{margin:0 0 12px;font-size:14px;line-height:1.6;color:#4b5565}
@media (max-width:860px){
  .al-head-btn{padding:16px 14px;flex-wrap:wrap}
  .al-head-txt{flex:1 1 100%}
  .al-head-side{flex:1 1 100%;justify-content:space-between}
  .al-rows{padding:2px 14px 10px}
  .al-info{grid-template-columns:1fr}
  .al-title h1{font-size:24px}
  .al-wrap{padding:0 14px 170px}
  .al-head-in{padding:12px 14px}
}
@media (max-width:520px){
  .al-kind{font-size:13px}
  .al-right{gap:12px}
  .al-price{min-width:78px;font-size:14px}
  .al-btn{width:40px;height:40px;border-radius:10px}
  .al-step{gap:7px}
  .al-qty{min-width:16px;font-size:16px}
}
`;

export default function AlanisIngressos() {
  const { items, getVenueItems, setVenueItems } = useCart();
  const [params] = useSearchParams();
  const [openKey, setOpenKey] = useState(() => {
    const k = params.get("setor");
    return SECTORS.some((x) => x.key === k) ? k : null;
  });

  // When a sector arrives pre-opened via ?setor=, scroll it into view so it
  // isn't left below the fold with no visible change.
  useEffect(() => {
    if (!openKey) return;
    const el = document.querySelector(`[data-testid="toggle-${openKey}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const [qty, setQty] = useState(() => {
    const existing = {};
    let treatAsSpent = false;
    try {
      if (localStorage.getItem("dr_order_backend_id")) {
        let snapshot = [];
        try {
          snapshot = JSON.parse(localStorage.getItem("dr_order_cart_snapshot") || "[]");
        } catch (_) {}
        treatAsSpent = cartSignature(snapshot) !== cartSignature(items);
      }
    } catch (_) {}
    if (!treatAsSpent) {
      getVenueItems(VENUE_SLUG).forEach((it) => {
        if (it.ticketId) existing[it.ticketId] = it.qty || 0;
      });
    }
    return existing;
  });
  const lastPushedRef = useRef(null);
  const sigOf = (m) =>
    Object.keys(m)
      .sort()
      .map((id) => `${id}:${m[id] || 0}`)
      .join("|");

  const inc = (id) => setQty((q) => ({ ...q, [id]: Math.min((q[id] || 0) + 1, MAX_QTY) }));
  const dec = (id) => setQty((q) => ({ ...q, [id]: Math.max((q[id] || 0) - 1, 0) }));

  useEffect(() => {
    const venueItems = TICKETS.filter((t) => (qty[t.id] || 0) > 0).map((t) => ({
      venueSlug: VENUE_SLUG,
      venue: VENUE,
      eventTitle: "ALANIS MORISSETTE",
      poster: "/alanis/mapa.jpg",
      day: DAY,
      sector: t.sector,
      ticket: t.label,
      unit: t.price,
      fee: 0,
      qty: qty[t.id],
      ticketId: t.id,
    }));
    lastPushedRef.current = sigOf(qty);
    setVenueItems(VENUE_SLUG, venueItems);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qty]);

  useEffect(() => {
    const external = {};
    getVenueItems(VENUE_SLUG).forEach((it) => {
      if (it.ticketId) external[it.ticketId] = it.qty || 0;
    });
    if (sigOf(external) === lastPushedRef.current) return;
    lastPushedRef.current = sigOf(external);
    setQty(external);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  return (
    <div className="al-page" data-testid="alanis-tickets-page">
      <style>{css}</style>
      <header className="al-head">
        <div className="al-head-in">
          <Link to="/" data-testid="alanis-home-link"><img src="/alanis/eventim-logo.svg" alt="Eventim" style={{ display: "block", height: 44, width: 92 }} /></Link>
          <Link to="/event/alanis-morissette" className="al-back" data-testid="alanis-back-link"><ChevronLeft size={18} /> Voltar ao evento</Link>
        </div>
      </header>

      <div className="al-herobg"><div className="al-hero" style={{ backgroundImage: 'url("/alanis/banner.jpg")' }} role="img" aria-label="Alanis Morissette 2027 — Thank U, Brasil" data-testid="alanis-hero" /></div>

      <div className="al-wrap">
        <div className="al-title" data-testid="alanis-title">
          <h1>ALANIS MORISSETTE</h1>
          <div className="al-meta">
            <span><CalendarDays size={18} /> quinta-feira, 18/11/2027 | 20:30</span>
            <span><MapPin size={18} /> SÃO PAULO | Nubank Parque</span>
          </div>
        </div>

        <h2 className="al-h2">Escolha seus ingressos</h2>
        <p className="al-sub">Valores já incluem taxas. Até 6 ingressos por CPF (máximo de 2 meias-entradas).</p>

        {SECTORS.map((s) => {
          const selected = TICKETS.filter((t) => t.sector === s.name).reduce((n, t) => n + (qty[t.id] || 0), 0);
          const open = openKey === s.key;
          return (
            <section key={s.key} className={`al-card${selected ? " has-qty" : ""}${open ? " is-open" : ""}`} style={{ "--c": s.color }} data-testid={`sector-${s.key}`}>
              <button type="button" className="al-head-btn" onClick={() => setOpenKey(open ? null : s.key)} aria-expanded={open} data-testid={`toggle-${s.key}`}>
                <div className="al-head-txt">
                  <div className="al-sec-name">{s.name}</div>
                  <div className="al-sec-desc">{s.desc}</div>
                </div>
                <div className="al-head-side">
                  {selected > 0 && <span className="al-badge" data-testid={`badge-${s.key}`}>{selected} selecionado{selected > 1 ? "s" : ""}</span>}
                  <span className="al-sec-from">Inteira <b>{BRL(s.price)}</b></span>
                  <ChevronDown size={22} className="al-chev" />
                </div>
              </button>
              {open && (
                <div className="al-rows" data-testid={`rows-${s.key}`}>
                  {KINDS.map((k) => {
                    const id = `alanis-${s.key}-${k.key}`;
                    const t = TICKETS.find((x) => x.id === id);
                    const n = qty[id] || 0;
                    return (
                      <div key={id} className={`al-row${k.key === "inteira" ? " is-inteira" : ""}`} data-testid={`row-${id}`}>
                        <div className="al-kind">{k.label}<Tag size={16} color="#ff9800" fill="#ff9800" aria-hidden style={{ flexShrink: 0 }} /></div>
                        <div className="al-right">
                          <div className="al-price">{BRL(t.price)}</div>
                          <div className="al-step">
                            <button className="al-btn al-minus" onClick={() => dec(id)} disabled={n === 0} aria-label={`Diminuir ${k.label} ${s.name}`} data-testid={`dec-${id}`}><Minus size={18} /></button>
                            <span className={`al-qty${n > 0 ? " on" : ""}`} data-testid={`qty-${id}`}>{n}</span>
                            <button className="al-btn al-plus" onClick={() => inc(id)} disabled={n >= MAX_QTY} aria-label={`Aumentar ${k.label} ${s.name}`} data-testid={`inc-${id}`}><Plus size={18} /></button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}

        <section className="al-info" data-testid="alanis-info">
          <img src="/alanis/mapa.jpg" alt="Mapa dos setores do Nubank Parque" />
          <div>
            <h3>Informações importantes</h3>
            <p><strong>Pré-venda Itaú Private e Personnalité:</strong> 14/12 às 10h no site (apenas online). <strong>Pré-venda Clientes Itaú:</strong> 15/12 às 10h no site (apenas online). <strong>Venda Geral:</strong> 16/12 às 10h no site e às 11h na bilheteria.</p>
            <p>Seu QR code estará disponível apenas 24 horas antes do evento. Não será possível entrar utilizando ingressos impressos ou capturas de tela.</p>
            <p>Meia-entrada: é obrigatório apresentar documento comprobatório na entrada do evento.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
