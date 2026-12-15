import { useState } from "react";

const CSS = `
#dr-hamb-btn{display:none;position:absolute;top:50%;right:12px;transform:translateY(-50%);width:44px;height:44px;background:transparent;border:0;padding:0;cursor:pointer;z-index:9999;align-items:center;justify-content:center}
#dr-hamb-btn span{position:absolute;left:10px;right:10px;height:2px;background:#fff;border-radius:2px}
#dr-hamb-btn span:nth-child(1){top:14px}
#dr-hamb-btn span:nth-child(2){top:21px}
#dr-hamb-btn span:nth-child(3){top:28px}
#dr-hamb-overlay{position:fixed;top:0;right:0;bottom:0;left:0;background:rgba(0,0,0,.5);z-index:10000;display:none}
#dr-hamb-overlay.open{display:block}
#dr-hamb-drawer{position:fixed;top:0;bottom:0;right:-280px;width:260px;background:#fff;z-index:10001;box-shadow:-2px 0 12px rgba(0,0,0,.2);transition:right .28s ease;display:flex;flex-direction:column;padding:50px 0 20px;box-sizing:border-box}
#dr-hamb-drawer.open{right:0}
#dr-hamb-drawer a{display:block;padding:14px 22px;color:#111;font-size:15px;border-bottom:1px solid #eee;text-decoration:none}
#dr-hamb-close{position:absolute;top:10px;right:10px;width:36px;height:36px;background:transparent;border:0;font-size:26px;line-height:1;color:#111;cursor:pointer}
@media (max-width:860px){#dr-hamb-btn{display:flex}.cl-header-nav{display:none!important}}
`;

// Menu hambúrguer (mobile) — mesmo padrão visual das páginas HTML do funil.
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const cls = open ? "open" : "";
  const noop = (e) => {
    e.preventDefault();
    setOpen(false);
  };
  return (
    <>
      <style>{CSS}</style>
      <button id="dr-hamb-btn" type="button" aria-label="Abrir menu" onClick={() => setOpen(true)} data-testid="mobile-menu-button">
        <span></span><span></span><span></span>
      </button>
      <div id="dr-hamb-overlay" className={cls} onClick={() => setOpen(false)} data-testid="mobile-menu-overlay" />
      <nav id="dr-hamb-drawer" className={cls} aria-label="Menu" data-testid="mobile-menu-drawer">
        <button id="dr-hamb-close" type="button" aria-label="Fechar menu" onClick={() => setOpen(false)} data-testid="mobile-menu-close">×</button>
        <a href="#" onClick={noop}>Suporte ao Fã</a>
        <a href="#" onClick={noop}>Entrar</a>
        <a href="#" onClick={noop}>Cadastre-se</a>
      </nav>
    </>
  );
}
