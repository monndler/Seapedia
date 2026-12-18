import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { productService } from "../services/productService";
import { Product, Category } from "../types/productTypes";
import ProductCard from "../components/product/ProductCard";
import ReviewSection from "../components/common/ReviewSection";
import { Search, PackageX } from "lucide-react";

const roles = [
  {
    title: "Buy",
    body: "Pay from your wallet. Checkout adds PPN tax and a delivery fee based on weight, and shows both before you confirm.",
    to: "/products",
    cta: "Browse products",
  },
  {
    title: "Sell",
    body: "Open a store, list your products and process incoming orders. Sales reports show what you earned.",
    to: "/register",
    cta: "Open a store",
  },
  {
    title: "Deliver",
    body: "Pick up available delivery jobs, drop off the order and collect your earnings in the wallet.",
    to: "/register",
    cta: "Find delivery jobs",
  },
];

const formatPrice = (price: number) => `Rp ${Number(price).toLocaleString("id-ID")}`;

const HomePage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await productService.getProducts({ page: 1, limit: 16 });
        setProducts(res.data);
      } catch (err) {
        console.error("Failed to load products:", err);
      } finally {
        setIsLoading(false);
      }
    };
    load();
    productService.getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : "/products");
  };

  const board = products.slice(0, 6);
  const shelf = products.slice(6);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h1 className="max-w-2xl text-4xl font-bold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
              Buy from Indonesian sellers. Pay from your wallet.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Sellers list their products, drivers deliver them, and you follow
              the order until it arrives.
            </p>

            <form onSubmit={handleSearch} role="search" className="mt-8 flex max-w-xl gap-2">
              <label htmlFor="hero-search" className="sr-only">Search products</label>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="hero-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What are you looking for?"
                  className="h-12 w-full rounded-md border border-input bg-card pl-10 pr-3 text-base placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
                />
              </div>
              <Button type="submit" size="lg" className="h-12">Search</Button>
            </form>

            <p className="mt-4 text-sm text-muted-foreground">
              Selling instead?{" "}
              <Link to="/register" className="font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700">
                Open a store
              </Link>
            </p>
          </div>

          {/* Price board */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border-2 border-brand-900 bg-card p-5 sm:p-6">
              <div className="flex items-baseline justify-between border-b border-border pb-3">
                <h2 className="text-lg font-bold">On Seapedia now</h2>
                <Link to="/products" className="text-sm font-semibold text-brand-600 underline-offset-4 hover:underline">
                  See all
                </Link>
              </div>

              {isLoading ? (
                <ul className="mt-4 space-y-5" aria-hidden="true">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <li key={i} className="h-9 animate-pulse rounded bg-muted" />
                  ))}
                </ul>
              ) : board.length === 0 ? (
                <p className="py-10 text-sm text-muted-foreground">
                  No products are listed yet. Sellers who open a store will appear here.
                </p>
              ) : (
                <ul className="mt-4 space-y-4">
                  {board.map((p) => (
                    <li key={p.id}>
                      <Link
                        to={`/products/${p.store?.slug}/${p.slug}`}
                        className="group block rounded outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span className="price-row">
                          <span className="truncate font-semibold group-hover:text-brand-600">{p.name}</span>
                          <span className="price-row__leader" aria-hidden="true" />
                          <span className="shrink-0 font-heading font-bold tabular">{formatPrice(p.price)}</span>
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {p.store?.name}
                          {p.stock === 0 && <span className="text-coral-600"> · Sold out</span>}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <nav aria-label="Categories" className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <h2 className="text-sm font-bold">Shop by category</h2>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products?category=${cat.id}`}
                  className="text-sm text-foreground underline decoration-border underline-offset-4 hover:text-brand-600 hover:decoration-brand-600"
                >
                  {cat.name}
                </Link>
              ))}
            </nav>
          </div>
        </section>
      )}

      {/* Product shelf */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 className="text-2xl font-bold">More to browse</h2>
          <Link to="/products" className="text-sm font-semibold text-brand-600 underline-offset-4 hover:underline">
            All products
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="animate-pulse rounded-lg border border-border bg-card">
                <div className="aspect-square rounded-t-lg bg-muted" />
                <div className="space-y-2 p-3">
                  <div className="h-3 w-1/3 rounded bg-muted" />
                  <div className="h-4 w-3/4 rounded bg-muted" />
                  <div className="h-4 w-1/2 rounded bg-muted" />
                </div>
              </div>
            ))}
          </div>
        ) : shelf.length === 0 ? (
          <div className="flex flex-col items-center rounded-lg border border-dashed border-border py-14 text-center">
            <PackageX className="mb-3 h-10 w-10 text-muted-foreground/50" aria-hidden="true" />
            <p className="font-semibold">Nothing else to show yet</p>
            <p className="mt-1 text-sm text-muted-foreground">New listings appear here as sellers add them.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {shelf.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Roles */}
      <section className="border-y border-border bg-secondary/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="max-w-xl text-2xl font-bold">Buy, sell or deliver with one account</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
            {roles.map((role) => (
              <div key={role.title} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <h3 className="text-lg font-bold">{role.title}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{role.body}</p>
                <Link
                  to={role.to}
                  className="mt-4 inline-block text-sm font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700"
                >
                  {role.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReviewSection />
    </div>
  );
};

export default HomePage;
