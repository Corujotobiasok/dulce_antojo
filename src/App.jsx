import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "5490000000000";

const HERO_BG =
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=2000&q=90";
const CHEESECAKE_IMG =
  "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1200&q=90";
const PROMO_BG =
  "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1600&q=90";

export default function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  const [toast, setToast] = useState(null);
  const [menuPulse, setMenuPulse] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const orderProduct = (product) => {
    const message = `Hola 👋 Vi su página y quiero pedir: ${product} 🍰`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
    showToast(`Abriendo WhatsApp • ${product}`);
  };

  const generalOrder = () => {
    const message = `Hola 👋 Vi su página y quiero hacer un pedido 🍰`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
    showToast("Abriendo WhatsApp 🍰");
  };

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
    setMenuPulse(true);
    setTimeout(() => setMenuPulse(false), 1200);
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] antialiased overflow-x-hidden selection:bg-[#e86a61]/20">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700&display=swap');
        * { font-family: "DM Sans", sans-serif; }
        .font-playfair { font-family: "Playfair Display", serif; }
      `}</style>

      {/* ============== NEW HERO - LINKTREE STYLE ============== */}
      <section className="relative w-full">
        {/* Light premium background with dessert image */}
        <div className="absolute inset-0">
          <img
            src={HERO_BG}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#f5f5f7]/85 backdrop-blur-[1.5px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-[#f5f5f7]/60 to-[#f5f5f7]" />
          {/* subtle vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_55%,_rgba(245,245,247,0.8)_100%)]" />
        </div>

        <div className="relative z-10 w-full max-w-[900px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col items-center text-center pt-[52px] pb-[56px] sm:pt-[72px] sm:pb-[72px]">
            {/* LOGO HERO - ONLY IDENTITY - NO H1 */}
            <div className="relative">
              <div className="w-[118px] h-[118px] sm:w-[136px] sm:h-[136px] rounded-full p-[3px] bg-gradient-to-br from-white via-white to-[#e8e8ea] shadow-[0_24px_48px_rgba(0,0,0,0.13),0_8px_16px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,1)]">
                <div className="w-full h-full rounded-full bg-white grid place-items-center border border-white relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-white to-[#f9f9fb]" />
                  <span className="relative font-playfair font-bold text-[38px] sm:text-[44px] tracking-[-2px] text-[#18181a]">
                    DA
                  </span>
                </div>
              </div>
              <div className="absolute -inset-6 -z-10 bg-white/60 blur-[28px] rounded-full" />
            </div>

            {/* Status pill small */}
            <div className="mt-6 inline-flex items-center gap-[7px] bg-white/90 backdrop-blur-xl border border-black/[0.05] shadow-[0_6px_16px_rgba(0,0,0,0.05)] px-[13px] h-[30px] rounded-full">
              <span className="w-[6px] h-[6px] rounded-full bg-[#45d88b] shadow-[0_0_0_3px_rgba(69,216,139,0.18)] animate-pulse" />
              <span className="text-[11.5px] font-bold tracking-[0.3px] uppercase text-[#1d1d1f]/80">
                Tomando pedidos
              </span>
            </div>

            {/* Subtitle only */}
            <p className="mt-5 font-playfair text-[18px] sm:text-[20px] font-medium text-[#1d1d1f]/70 tracking-[-0.3px]">
              Postres caseros 🍓
            </p>

            {/* Location line */}
            <div className="mt-3 flex items-center gap-2 text-[13px] sm:text-[14px] text-[#6e6e73] font-medium flex-wrap justify-center">
              <span className="inline-flex items-center gap-1">
                📍 Avellaneda, Gualeguaychú
              </span>
              <span className="w-[3px] h-[3px] rounded-full bg-[#d2d2d7] hidden sm:block" />
              <span className="inline-flex items-center gap-1">
                ⭐ 4.9 <span className="text-[#a1a1a6]">(120)</span>
              </span>
            </div>

            {/* 6. Two stacked buttons */}
            <div className="mt-8 w-full max-w-[380px] flex flex-col gap-3">
              <button
                onClick={scrollToMenu}
                className="group w-full h-[58px] rounded-[16px] bg-[#18181a] text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-[0_12px_28px_rgba(0,0,0,0.18)] hover:shadow-[0_18px_36px_rgba(0,0,0,0.22)] hover:-translate-y-[2px] active:translate-y-[0px] transition-all"
              >
                Ver el menú
                <span className="group-hover:translate-y-[2px] transition-transform">
                  ↓
                </span>
              </button>

              <button
                onClick={generalOrder}
                className="w-full h-[58px] rounded-[16px] bg-white text-[#1d1d1f] font-bold text-[15px] flex items-center justify-center gap-2 border border-[#e86a61]/25 shadow-[0_10px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_30px_rgba(0,0,0,0.08)] hover:-translate-y-[2px] hover:border-[#e86a61]/40 active:translate-y-[0px] transition-all"
              >
                💬 Pedir por WhatsApp
              </button>
            </div>

            {/* 7. Small row icons */}
            <div className="mt-6 flex items-center gap-2">
              <button
                onClick={() => showToast("Instagram: @dulce.antojo 🍓")}
                className="h-[40px] px-4 rounded-full bg-white border border-black/[0.06] shadow-[0_6px_16px_rgba(0,0,0,0.06)] inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1d1d1f] hover:bg-[#18181a] hover:text-white hover:border-[#18181a] hover:-translate-y-[1px] transition-all"
              >
                <span className="text-[14px]">◎</span> Instagram
              </button>
              <button
                onClick={() => showToast("📍 Avellaneda, Gualeguaychú - Entregas a domicilio")}
                className="h-[40px] px-4 rounded-full bg-white border border-black/[0.06] shadow-[0_6px_16px_rgba(0,0,0,0.06)] inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1d1d1f] hover:bg-[#18181a] hover:text-white hover:border-[#18181a] hover:-translate-y-[1px] transition-all"
              >
                📍 Ubicación
              </button>
              <button 
                onClick={() => showToast("🕒 Lun a Sáb 10-20hs • Dom cerrado")}
                className="h-[40px] px-4 rounded-full bg-white border border-black/[0.06] shadow-[0_6px_16px_rgba(0,0,0,0.06)] inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1d1d1f] hover:bg-[#18181a] hover:text-white hover:border-[#18181a] hover:-translate-y-[1px] transition-all">
                🕒 Horario
              </button>
            </div>

            {/* subtle divider hint */}
            <div className="mt-10 flex flex-col items-center gap-3 opacity-60">
              <div className="w-[1px] h-[28px] bg-gradient-to-b from-black/20 to-transparent" />
              <span className="text-[11px] font-bold tracking-[1.2px] uppercase text-[#6e6e73]">
                Desliza para explorar
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============== CONTENT (kept from original) ============== */}
      <main className="max-w-[900px] mx-auto px-5 sm:px-8 pb-28">
        {/* Favorito */}
        <section className="mt-6 sm:mt-10">
          <div className="text-[#e86a61] text-[12px] font-extrabold tracking-[1px] uppercase">
            El favorito
          </div>
          <h2 className="font-playfair mt-3 text-[38px] sm:text-[60px] leading-[0.95] tracking-[-2.5px] font-semibold text-[#1d1d1f]">
            El postre del que
            <br className="hidden sm:block" /> todos hablan.
          </h2>
          <p className="mt-4 max-w-[520px] text-[16px] sm:text-[17px] leading-[1.55] text-[#6e6e73]">
            Si es tu primera vez por acá, empezá por este. No prometemos que
            puedas pedir solo uno.
          </p>

          <article className="mt-8 bg-white rounded-[28px] overflow-hidden grid sm:grid-cols-[1.1fr_1fr] shadow-[0_20px_50px_rgba(0,0,0,0.07)] border border-black/[0.02] group">
            <div className="min-h-[320px] sm:min-h-[420px] overflow-hidden">
              <img
                src={CHEESECAKE_IMG}
                alt="Cheesecake de frutos rojos"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-[800ms] ease-[cubic-bezier(.2,.8,.2,1)]"
              />
            </div>
            <div className="p-[28px] sm:p-[44px_38px] flex flex-col justify-center">
              <h3 className="font-playfair text-[34px] sm:text-[40px] leading-[0.95] tracking-[-1.5px]">
                Cheesecake de frutos rojos
              </h3>
              <p className="mt-4 text-[#6e6e73] text-[15px] sm:text-[16px] leading-[1.55]">
                Cremoso, intenso y con una capa irresistible de frutos rojos.
              </p>
              <div className="mt-6 text-[#e86a61] text-[24px] font-extrabold">
                $8.500
              </div>
              <button
                onClick={() => orderProduct("Cheesecake de frutos rojos")}
                className="mt-6 w-full h-[56px] rounded-[16px] bg-[#18181a] text-white font-bold text-[15px] inline-flex items-center justify-center gap-2 hover:bg-black hover:-translate-y-[1px] active:translate-y-0 transition-all shadow-[0_10px_24px_rgba(0,0,0,0.14)]"
              >
                ◉ Quiero probarlo
              </button>
              <p className="mt-4 text-center text-[12px] text-[#a1a1a6] font-medium">
                Entrega hoy · Quedan 5 porciones
              </p>
            </div>
          </article>
        </section>

        {/* Menú */}
        <section id="menu" className={`mt-[88px] scroll-mt-8 rounded-[28px] transition-all duration-700 ${menuPulse ? "bg-white shadow-[0_0_0_2px_#e86a61]/20 shadow-[0_20px_40px_rgba(0,0,0,0.06)] p-4 sm:p-6 -m-4 sm:-m-6" : ""}`}>
          <div className="text-[#e86a61] text-[12px] font-extrabold tracking-[1px] uppercase">
            Nuestro menú
          </div>
          <h2 className="font-playfair mt-3 text-[38px] sm:text-[62px] leading-[1] tracking-[-2.5px] font-semibold">
            Elegí tu antojo.
          </h2>
          <p className="mt-3 max-w-[520px] text-[16px] sm:text-[17px] leading-[1.55] text-[#6e6e73]">
            Tocá cualquier postre y hacé tu pedido directamente.
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[
              {
                name: "Brownies 🍫",
                desc: "Chocolate intenso.",
                price: "Desde $3.500",
                img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=90",
                id: "Brownies caseros",
              },
              {
                name: "Tortas 🎂",
                desc: "Para cualquier ocasión.",
                price: "Desde $7.000",
                img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=90",
                id: "Tortas",
              },
              {
                name: "Mini cakes 🍓",
                desc: "Pequeños. Peligrosos.",
                price: "Desde $2.500",
                img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=90",
                id: "Mini cakes",
              },
              {
                name: "Box dulce 🎁",
                desc: "Para compartir. O no.",
                price: "Desde $6.000",
                img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=700&q=90",
                id: "Box dulce",
              },
            ].map((p) => (
              <article
                key={p.id}
                onClick={() => orderProduct(p.id)}
                className="group bg-white rounded-[22px] overflow-hidden cursor-pointer shadow-[0_10px_25px_rgba(0,0,0,0.05)] border border-black/[0.02] hover:shadow-[0_20px_40px_rgba(0,0,0,0.10)] hover:-translate-y-[6px] active:translate-y-0 transition-all duration-300"
              >
                <div className="h-[170px] sm:h-[180px] overflow-hidden relative">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur grid place-items-center text-[12px] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all">
                    ↗
                  </div>
                </div>
                <div className="p-[15px] sm:p-[18px]">
                  <h3 className="font-semibold text-[16px] leading-tight">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-[#6e6e73] text-[13px] leading-[1.3]">
                    {p.desc}
                  </p>
                  <span className="mt-3 inline-block text-[#e86a61] font-extrabold text-[13px]">
                    {p.price}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Promo */}
        <section className="mt-[70px] relative rounded-[28px] overflow-hidden min-h-[260px] flex items-center p-7 sm:p-[45px] text-white">
          <img
            src={PROMO_BG}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/95 via-[#140a0a]/80 to-[#0a0a0a]/30" />
          <div className="relative z-10 w-full flex flex-col sm:flex-row sm:items-center justify-between gap-6 sm:gap-[30px]">
            <div>
              <div className="text-[#f78a83] text-[11px] font-extrabold tracking-[1px] uppercase">
                Solo por hoy
              </div>
              <h2 className="font-playfair mt-3 text-[34px] sm:text-[42px] leading-[0.95] tracking-[-1px]">
                Algo dulce para compartir.
              </h2>
              <p className="mt-2 text-white/70 text-[14px] sm:text-[15px]">
                4 brownies + 2 mini cheesecakes + 4 cupcakes.
              </p>
            </div>
            <div className="flex items-center justify-between sm:justify-start gap-6 w-full sm:w-auto">
              <div className="text-[#ff7169] text-[34px] sm:text-[38px] font-extrabold tracking-[-1px]">
                $12.000
              </div>
              <button
                onClick={() => orderProduct("Box especial para compartir")}
                className="h-[52px] px-7 rounded-[14px] bg-[#f45b54] text-white font-extrabold text-[14px] hover:bg-[#ff5e57] hover:-translate-y-[1px] active:translate-y-0 transition-all shadow-[0_10px_24px_rgba(244,91,84,0.35)]"
              >
                Lo quiero 🔥
              </button>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="mt-[88px]">
          <div className="text-[#e86a61] text-[12px] font-extrabold tracking-[1px] uppercase">
            Clientes felices
          </div>
          <h2 className="font-playfair mt-3 text-[36px] sm:text-[52px] leading-[0.95] tracking-[-2px] font-semibold max-w-[520px]">
            Ellos ya cayeron en la tentación.
          </h2>

          <div className="mt-7 grid sm:grid-cols-2 gap-4">
            <article className="bg-white rounded-[24px] p-7 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-black/[0.02]">
              <div className="text-[14px] tracking-[1px]">⭐⭐⭐⭐⭐</div>
              <p className="mt-4 font-medium text-[18px] leading-[1.45] tracking-[-0.2px]">
                “El cheesecake fue literalmente lo mejor que comí esta semana.”
              </p>
              <span className="mt-5 block text-[#6e6e73] text-[13px]">
                — Sofía M.
              </span>
            </article>
            <article className="bg-white rounded-[24px] p-7 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-black/[0.02]">
              <div className="text-[14px] tracking-[1px]">⭐⭐⭐⭐⭐</div>
              <p className="mt-4 font-medium text-[18px] leading-[1.45] tracking-[-0.2px]">
                “Pedí brownies para compartir. Error. No quería compartirlos.”
              </p>
              <span className="mt-5 block text-[#6e6e73] text-[13px]">
                — Martina R.
              </span>
            </article>
          </div>
        </section>

       {/* Final CTA */}
       <section className="mt-[88px] bg-[#18181a] text-white rounded-[30px] p-8 sm:p-[55px] text-center relative overflow-hidden">
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(232,106,97,0.18),_transparent_60%)]" />
         <div className="relative">
           <h2 className="font-playfair text-[36px] sm:text-[54px] leading-[0.9] tracking-[-2px]">
             Ya sabés qué se te antoja.
           </h2>
           <p className="max-w-[460px] mx-auto mt-4 text-[#a1a1a6] text-[16px] sm:text-[17px] leading-[1.5]">
             Escribinos, elegí tu favorito y coordinamos tu pedido.
           </p>
           <button
             onClick={generalOrder}
             className="mt-7 h-[58px] px-8 rounded-[16px] bg-[#e86a61] text-white font-bold text-[15px] inline-flex items-center justify-center gap-2 hover:bg-[#ef7a73] hover:-translate-y-[1px] active:translate-y-0 transition-all shadow-[0_12px_28px_rgba(232,106,97,0.35)]"
           >
             🍰 Hacer mi pedido
           </button>
         </div>
       </section>

        {/* Mini Map - 90px premium strip */}
        <section
          className="mini-map group relative mt-10 rounded-[22px] overflow-hidden border border-black/[0.06] shadow-[0_12px_32px_rgba(0,0,0,0.07),0_2px_8px_rgba(0,0,0,0.04)] cursor-pointer select-none"
          style={{ height: "90px", borderRadius: "22px", overflow: "hidden", marginTop: "40px" }}
          onClick={() => window.open("https://maps.google.com/?q=Avellaneda,Gualeguaychú", "_blank")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              window.open("https://maps.google.com/?q=Avellaneda,Gualeguaychú", "_blank");
            }
          }}
        >
          {/* Map background - desaturated OSM style image */}
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
            alt="Mapa ubicación"
            className="absolute inset-0 w-full h-full object-cover grayscale-[0.15] contrast-[1.05] saturate-[0.35] group-hover:scale-[1.02] transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)]"
          />
          {/* Light wash + street tint */}
          <div className="absolute inset-0 bg-[#f5f5f7]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/70 to-white/45 backdrop-blur-[0.5px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(255,255,255,0.6)_100%)]" />

          {/* Subtle dotted streets pattern overlay */}
          <div className="absolute inset-0 opacity-[0.07] mix-blend-multiply" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23111' stroke-width='0.6'%3E%3Cpath d='M0 20 H40 M20 0 V40 M0 0 L40 40 M40 0 L0 40'/%3E%3C/g%3E%3C/svg%3E")` }} />

          {/* Center pin accent - subtle */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none hidden sm:flex">
            <div className="w-[30px] h-[30px] rounded-full bg-white shadow-[0_6px_16px_rgba(0,0,0,0.12)] grid place-items-center border border-black/[0.06]">
              <span className="text-[14px]">📍</span>
            </div>
            <div className="absolute -inset-2 bg-[#e86a61]/15 blur-[10px] rounded-full -z-10" />
          </div>

          {/* Content bar */}
          <div className="relative z-10 h-full w-full flex items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#18181a] text-white grid place-items-center text-[14px] shadow-[0_4px_10px_rgba(0,0,0,0.15)] flex-shrink-0">
                📍
              </div>
              <div className="min-w-0">
                <div className="text-[13px] sm:text-[14px] font-bold tracking-[-0.2px] text-[#1d1d1f] leading-none">
                  Estamos en Avellaneda
                </div>
                <div className="text-[11px] font-medium text-[#6e6e73] mt-[3px] hidden sm:block">
                  Gualeguaychú • Entregas a domicilio
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="hidden sm:flex items-center gap-1 text-[11px] font-semibold text-[#6e6e73] mr-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#45d88b] animate-pulse" />
                Abierto
              </div>
              <div className="h-[34px] px-3.5 sm:px-4 rounded-full bg-[#18181a] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 shadow-[0_6px_14px_rgba(0,0,0,0.18)] group-hover:bg-black group-hover:-translate-y-[1px] group-hover:shadow-[0_10px_20px_rgba(0,0,0,0.22)] transition-all">
                <span className="hidden sm:inline">📍</span> Ver en Google Maps
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center pt-10 pb-32 sm:pb-28 text-[#6e6e73] text-[14px]">
        <p className="font-medium text-[#1d1d1f]">Dulce Antojo 🤍</p>
        <p className="mt-3">
          Diseño digital por <strong className="text-[#1d1d1f]">Studio Veco</strong>
        </p>
      </footer>

      {/* Floating order bar */}
      <div className="fixed left-1/2 -translate-x-1/2 bottom-[18px] w-[min(760px,calc(100%-24px))] bg-[rgba(25,25,27,0.94)] backdrop-blur-[22px] rounded-[20px] sm:rounded-[24px] px-3 py-2.5 sm:pl-5 sm:pr-3 flex items-center justify-between text-white z-50 shadow-[0_20px_60px_rgba(0,0,0,0.30)] border border-white/10">
        <div className="hidden sm:block">
          <small className="block text-[#a1a1a6] text-[12px] leading-none mb-1">
            ¿Ya elegiste?
          </small>
          <strong className="text-[14px] font-bold">Hacé tu pedido 🍰</strong>
        </div>
        <div className="sm:hidden text-[13px] font-semibold px-2">¿Ya elegiste? 🍰</div>
        <button
          onClick={generalOrder}
          className="h-[46px] sm:h-[48px] px-5 sm:px-7 rounded-[14px] sm:rounded-[17px] bg-[#f45b54] text-white font-extrabold text-[14px] hover:bg-[#ff5e57] active:scale-[0.98] transition-all"
        >
          ◉ Pedir ahora
        </button>
      </div>

      {/* Toast feedback - visible response for validator + UX */}
      {toast && (
        <div className="fixed left-1/2 -translate-x-1/2 bottom-[92px] z-[60] animate-[in_.28s_ease]">
          <div className="bg-[#18181a] text-white text-[13px] font-semibold px-4 py-2.5 rounded-full shadow-[0_12px_24px_rgba(0,0,0,0.20)] border border-white/10 whitespace-nowrap max-w-[92vw] overflow-hidden text-ellipsis">
            {toast}
          </div>
        </div>
      )}
      <style>{`@keyframes in { from { opacity:0; transform:translate(-50%,8px) scale(.96)} to {opacity:1; transform:translate(-50%,0) scale(1)}}`}</style>
    </div>
  );
}
