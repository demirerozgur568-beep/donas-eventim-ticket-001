# Mobile (Android 412x915 / iOS 393x852) regression check for /camarote/<slug> pages: totals + horizontal overflow
# Run via browser_automation tool body (uses `page` object). Pass criteria: tot==EXP[slug] AND layoutW == device width.
EXP = {"allegria": "R$ 2.480,00", "aura": "R$ 25.156,00", "camisa-10": "R$ 2.980,00", "lounge-carioca": "R$ 700,00",
       "folia-tropical": "R$ 600,00", "n1": "R$ 8.500,00", "portela": "R$ 2.666,66", "lounge-viradouro": "R$ 2.600,00",
       "atmosfera": "R$ 3.780,00", "rio": "R$ 1.060,00", "explode-coracao": "R$ 5.000,00",
       "bateria-nota-10": "R$ 2.800,00", "nosso": "R$ 29.121,00"}
# Steps per page: ctx = browser.new_context(viewport=..., is_mobile=True); goto; click first [data-testid^=date-];
# real-click (NOT JS click) first [data-testid^=inc-] twice; read [data-testid=summary-total];
# evaluate window.innerWidth / documentElement.scrollWidth -> must equal device width (no horizontal overflow).
