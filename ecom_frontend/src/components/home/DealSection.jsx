import ProductCard from "../common/ProductCard";

function DealSection({ products = [], isLoading = false, hasError = false }) {
  return (
    <div className="bg-slate-100 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-600">
              Daily Picks
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Today&apos;s Deals
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Browse handpicked products from your live catalog with better prices,
              real images, and quick add-to-cart actions.
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="mt-8 rounded-3xl bg-white p-10 text-center text-slate-500 shadow-sm">
            Loading today&apos;s deals...
          </div>
        ) : hasError ? (
          <div className="mt-8 rounded-3xl border border-red-100 bg-red-50 p-10 text-center text-red-600">
            Could not load deals right now. Please refresh and try again.
          </div>
        ) : products.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            Deals will appear here once products are available.
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.productId} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DealSection;
