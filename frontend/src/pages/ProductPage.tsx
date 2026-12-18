import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { productService } from "../services/productService";
import { Product, Category } from "../types/productTypes";
import ProductCard from "../components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, PackageX, Search, X } from "lucide-react";
import BackButton from "@/components/common/BackButton";

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || ""
  );

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const res = await productService.getProducts({
        page,
        limit: 20,
        ...(search && { search }),
        ...(selectedCategory && { categoryId: selectedCategory }),
      });
      setProducts(res.data);
      setTotalPages(res.meta.totalPages);
    } catch {
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await productService.getCategories();
      setCategories(data);
    } catch {
      setCategories([]);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Sync URL params → local state when URL changes (e.g. from Navbar search)
  useEffect(() => {
    const urlSearch = searchParams.get("search") || "";
    const urlCategory = searchParams.get("category") || "";
    setSearch(urlSearch);
    setSelectedCategory(urlCategory);
    setPage(1);
  }, [searchParams]);

  useEffect(() => {
    fetchProducts();
  }, [page, search, selectedCategory]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set("search", value);
      else next.delete("search");
      return next;
    });
  };

  const handleCategoryChange = (id: string) => {
    setSelectedCategory(id);
    setPage(1);
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (id) next.set("category", id);
      else next.delete("category");
      return next;
    });
  };

  const handleClear = () => {
    setSearch("");
    setSelectedCategory("");
    setPage(1);
    setSearchParams({});
  };

  const activeCategory = categories.find((c) => c.id === selectedCategory);

  const chip = (active: boolean) =>
    `rounded-md border px-3 py-1.5 text-sm font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring ${
      active
        ? "border-brand-600 bg-brand-600 text-white"
        : "border-input bg-card text-foreground hover:border-brand-600 hover:text-brand-600"
    }`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <BackButton fallback="/"/>
      <h1 className="text-3xl font-bold">
        {activeCategory ? activeCategory.name : search ? `Results for “${search}”` : "All products"}
      </h1>

      <div className="mt-6 flex flex-col gap-5">
        <div className="relative max-w-xl">
          <label htmlFor="product-search" className="sr-only">Search products</label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="product-search"
            placeholder="Search products"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-9 pr-9"
          />
          {search && (
            <button
              onClick={() => handleSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div role="group" aria-label="Categories" className="flex flex-wrap gap-2">
          <button onClick={() => handleCategoryChange("")} className={chip(selectedCategory === "")}>
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={chip(selectedCategory === cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {(search || selectedCategory) && (
          <button
            onClick={handleClear}
            className="flex w-fit items-center gap-1 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" /> Clear filters
          </button>
        )}
      </div>

      <div className="mt-8">
        {isLoading ? (
          <div className="flex items-center justify-center py-20" role="status" aria-label="Loading products">
            <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center rounded-lg border border-dashed border-border py-20 text-center">
            <PackageX className="mb-4 h-12 w-12 text-muted-foreground/50" aria-hidden="true" />
            <p className="font-semibold">No products match your search</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try a different word or remove a filter.
            </p>
            <Button variant="outline" className="mt-5" onClick={handleClear}>
              Clear filters
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {totalPages > 1 && (
              <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <span className="px-2 text-sm text-muted-foreground tabular">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                </Button>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;