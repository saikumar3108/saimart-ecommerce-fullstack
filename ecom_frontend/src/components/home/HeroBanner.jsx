import { useNavigate } from "react-router-dom";

function HeroBanner() {
  const navigate = useNavigate();

  return (
    <div className="overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(251,146,60,0.28),_transparent_28%),linear-gradient(135deg,#0f172a,#1d4ed8_55%,#0f766e)] px-6 py-16 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-200">
            Join SaiMart
          </p>

          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
            Mega Shopping Sale
          </h1>

          <p className="mt-5 max-w-2xl text-lg text-slate-200">
            Explore trending mobiles, top electronics, fashion essentials, books,
            shoes, and sports gear with fresh catalog updates and better prices.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => navigate("/category")}
              className="rounded-full bg-orange-500 px-8 py-3 text-lg font-semibold transition hover:bg-orange-400"
            >
              Shop Now
            </button>

            <button
              onClick={() => navigate("/category?name=Mobiles")}
              className="rounded-full border border-white/30 px-8 py-3 text-lg font-semibold text-white/90 transition hover:bg-white/10"
            >
              Explore Mobiles
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-white/10 p-5 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.25em] text-orange-200">
              Categories
            </p>
            <p className="mt-3 text-3xl font-bold">6+</p>
            <p className="mt-2 text-sm text-slate-200">
              Mobiles, electronics, fashion, books, shoes, and sports.
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-5 backdrop-blur">
            <p className="text-sm uppercase tracking-[0.25em] text-orange-200">
              Curated Brands
            </p>
            <p className="mt-3 text-3xl font-bold">Top Picks</p>
            <p className="mt-2 text-sm text-slate-200">
              Apple, Vivo, Oppo, Nike, Adidas, Samsung, Sony and more.
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-5 backdrop-blur sm:col-span-2">
            <p className="text-sm uppercase tracking-[0.25em] text-orange-200">
              Today&apos;s Highlight
            </p>
            <p className="mt-3 text-2xl font-bold">Live catalog with real images and current prices</p>
            <p className="mt-2 text-sm text-slate-200">
              Your storefront now shows updated product data instead of static demo placeholders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroBanner;
