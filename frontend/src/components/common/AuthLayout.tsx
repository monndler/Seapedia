import { ReactNode } from "react";
import Logo from "./Logo";

interface AuthLayoutProps {
  panelTitle: string;
  panelPoints: { title: string; body: string }[];
  heading: string;
  subheading: string;
  children: ReactNode;
}

const AuthLayout = ({ panelTitle, panelPoints, heading, subheading, children }: AuthLayoutProps) => (
  <div className="flex min-h-[calc(100vh-4rem)]">
    <aside className="hidden flex-col justify-between bg-brand-800 p-12 text-brand-100 lg:flex lg:w-5/12">
      <Logo tone="light" />

      <div className="max-w-md">
        <h2 className="text-4xl font-bold leading-tight text-white">{panelTitle}</h2>
        <dl className="mt-10 space-y-6">
          {panelPoints.map((point) => (
            <div key={point.title} className="border-t border-brand-600 pt-4">
              <dt className="font-heading font-semibold text-white">{point.title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-brand-200">{point.body}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="text-xs text-brand-300">© {new Date().getFullYear()} Seapedia</p>
    </aside>

    <main className="flex flex-1 items-center justify-center px-6 py-12 sm:px-12">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold">{heading}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{subheading}</p>
        <div className="mt-8">{children}</div>
      </div>
    </main>
  </div>
);

export default AuthLayout;
