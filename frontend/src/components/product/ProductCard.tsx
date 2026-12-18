import { Link } from "react-router-dom";
import { Product } from "../../types/productTypes";
import { Star, ImageOff } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const primaryImage = product.images?.find((img) => img.isPrimary) || product.images?.[0];
  const soldOut = product.stock === 0;

  const avgRating = product.reviews?.length
    ? product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length
    : null;

  return (
    <Link
      to={`/products/${product.store?.slug}/${product.slug}`}
      className="group block h-full rounded-lg border border-border bg-card outline-none transition-colors hover:border-brand-600 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="relative aspect-square overflow-hidden rounded-t-lg border-b border-border bg-white">
        {primaryImage ? (
          <img
            src={primaryImage.url}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full object-contain p-2 ${soldOut ? "opacity-50 grayscale" : ""}`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted">
            <ImageOff className="h-7 w-7 text-muted-foreground/50" aria-hidden="true" />
          </div>
        )}
        {soldOut && (
          <span className="absolute left-2 top-2 rounded-md bg-coral-600 px-2 py-0.5 text-xs font-semibold text-white">
            Sold out
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1 p-3">
        <p className="truncate text-xs text-muted-foreground">{product.store?.name}</p>
        <h3 className="line-clamp-2 min-h-[2.5rem] font-sans text-sm font-semibold leading-snug tracking-normal text-foreground group-hover:text-brand-600">
          {product.name}
        </h3>
        <p className="mt-1 font-heading text-base font-bold text-foreground tabular">
          Rp {Number(product.price).toLocaleString("id-ID")}
        </p>
        <p className="flex items-center gap-1 text-xs text-muted-foreground">
          {avgRating ? (
            <>
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span className="font-semibold text-foreground tabular">{avgRating.toFixed(1)}</span>
              <span className="tabular">({product.reviews?.length})</span>
            </>
          ) : (
            "No reviews yet"
          )}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
