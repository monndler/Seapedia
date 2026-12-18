import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useCart } from "../hooks/useCart";
import Logo from "@/components/common/Logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import {
  Search, ShoppingCart, LogOut, LayoutDashboard,
  Wallet, ShoppingBag, MapPin, Plus,
  TrendingUp, Truck, Users, Tag,
} from "lucide-react";
import { toast } from "sonner";

const roleLabel = (role: string) => role.charAt(0) + role.slice(1).toLowerCase();

const Navbar = () => {
  const { isAuthenticated, user, logout, activeRole } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const { itemCount } = useCart();

  const handleLogout = () => {
    logout();
    toast.success("Logged out.");
    navigate("/");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/products?search=${encodeURIComponent(q)}` : "/products");
  };

  const searchField = (
    <form onSubmit={handleSearch} role="search" className="relative w-full">
      <label htmlFor="site-search" className="sr-only">Search products</label>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        id="site-search"
        type="search"
        placeholder="Search products"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="h-10 w-full rounded-md border border-input bg-card pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30"
      />
    </form>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center gap-6">
          <Logo className="shrink-0" />

          <div className="hidden max-w-xl flex-1 md:block">{searchField}</div>

          <nav aria-label="Main" className="ml-auto flex items-center gap-1">
            <Link
              to="/products"
              className="hidden rounded-md px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted sm:block"
            >
              Products
            </Link>

            {isAuthenticated ? (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  onClick={() => navigate("/cart")}
                  aria-label={itemCount > 0 ? `Cart, ${itemCount} items` : "Cart"}
                >
                  <ShoppingCart className="h-5 w-5" />
                  {itemCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-coral-600 px-1 text-[10px] font-bold leading-none text-white tabular">
                      {itemCount > 99 ? "99+" : itemCount}
                    </span>
                  )}
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-10 gap-2 px-2">
                      <Avatar className="h-7 w-7">
                        <AvatarFallback className="bg-brand-600 text-xs font-bold text-white">
                          {user?.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="hidden flex-col items-start text-left md:flex">
                        <span className="max-w-28 truncate text-sm font-semibold leading-tight">
                          {user?.name}
                        </span>
                        {activeRole && (
                          <span className="text-xs font-normal leading-tight text-muted-foreground">
                            {roleLabel(activeRole)}
                          </span>
                        )}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <p className="truncate text-sm font-semibold">{user?.name}</p>
                      <p className="truncate text-xs font-normal text-muted-foreground">{user?.email}</p>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />

                    <DropdownMenuItem onClick={() => {
                      if (activeRole === "SELLER") navigate("/seller/store");
                      else if (activeRole === "DRIVER") navigate("/driver/dashboard");
                      else if (activeRole === "ADMIN") navigate("/admin/dashboard");
                      else navigate("/buyer/dashboard");
                    }}>
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Dashboard
                    </DropdownMenuItem>

                    {activeRole === "BUYER" && (
                      <>
                        <DropdownMenuItem onClick={() => navigate("/wallet")}>
                          <Wallet className="mr-2 h-4 w-4" />
                          My Wallet
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => navigate("/orders")}>
                          <ShoppingBag className="mr-2 h-4 w-4" />
                          My Orders
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => navigate("/addresses")}>
                          <MapPin className="mr-2 h-4 w-4" />
                          My Addresses
                        </DropdownMenuItem>
                      </>
                    )}

                    {activeRole === "SELLER" && (
                      <>
                        <DropdownMenuItem onClick={() => navigate("/seller/orders")}>
                          <ShoppingBag className="mr-2 h-4 w-4" />
                          Pesanan Masuk
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => navigate("/seller/products/create")}>
                          <Plus className="mr-2 h-4 w-4" />
                          Tambah Produk
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => navigate("/seller/reports")}>
                          <TrendingUp className="mr-2 h-4 w-4" />
                          Laporan
                        </DropdownMenuItem>
                      </>
                    )}

                    {activeRole === "DRIVER" && (
                      <>
                        <DropdownMenuItem onClick={() => navigate("/driver/jobs")}>
                          <Truck className="mr-2 h-4 w-4" />
                          Available Jobs
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => navigate("/wallet")}>
                          <Wallet className="mr-2 h-4 w-4" />
                          Earnings Wallet
                        </DropdownMenuItem>
                      </>
                    )}

                    {activeRole === "ADMIN" && (
                      <>
                        <DropdownMenuItem onClick={() => navigate("/admin/users")}>
                          <Users className="mr-2 h-4 w-4" />
                          Kelola User
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => navigate("/admin/vouchers")}>
                          <Tag className="mr-2 h-4 w-4" />
                          Voucher & Promo
                        </DropdownMenuItem>
                      </>
                    )}

                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-coral-600 focus:text-coral-600"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link to="/login">Log in</Link>
                </Button>
                <Button asChild>
                  <Link to="/register">Sign up</Link>
                </Button>
              </>
            )}
          </nav>
        </div>

        <div className="pb-3 md:hidden">{searchField}</div>
      </div>
    </header>
  );
};

export default Navbar;
