import { Link } from "react-router-dom";
import Logo from "@/components/common/Logo";

const columns = [
  {
    title: "Shop",
    links: [
      { to: "/products", label: "All products" },
      { to: "/vouchers", label: "Vouchers" },
      { to: "/cart", label: "Cart" },
    ],
  },
  {
    title: "Sell and deliver",
    links: [
      { to: "/register", label: "Open a store" },
      { to: "/register", label: "Drive for Seapedia" },
    ],
  },
  {
    title: "Account",
    links: [
      { to: "/login", label: "Log in" },
      { to: "/register", label: "Sign up" },
      { to: "/dashboard", label: "Dashboard" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="mt-auto bg-brand-900 text-brand-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Logo tone="light" />
            <p className="mt-4 text-sm leading-relaxed text-brand-200">
              A marketplace for buyers, sellers and drivers across Indonesia.
              Pay from your wallet and follow each order to your door.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="font-heading text-sm font-semibold text-white">{col.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-brand-200 underline-offset-4 hover:text-white hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-brand-700 pt-6 text-xs text-brand-300">
          © {new Date().getFullYear()} Seapedia. Built for COMPFEST 18 Software Engineering Academy.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
