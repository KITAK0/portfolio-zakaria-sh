import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  useLocation,
} from "react-router";

import serifFont from "@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2?url";
import sansFont from "@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2?url";

import type { Route } from "./+types/root";
import "@fontsource-variable/instrument-sans";
import "@fontsource/instrument-serif/400.css";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "manifest", href: "/site.webmanifest" },
  {
    rel: "preload",
    href: serifFont,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  {
    rel: "preload",
    href: sansFont,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const lang = location.pathname === "/fr" || location.pathname.startsWith("/fr/") ? "fr" : "en";

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f4efe6" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#11120e" media="(prefers-color-scheme: dark)" />
        <Meta />
        <Links />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem("theme");var d=window.matchMedia("(prefers-color-scheme: dark)").matches;if(s==="dark"||(!s&&d)){document.documentElement.classList.add("dark")}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
        {__VERCEL__ ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let title = "Something went wrong";
  let message = "An unexpected error occurred. Please try again.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    title = error.status === 404 ? "Page not found" : `Error ${error.status}`;
    message = error.status === 404 ? "That page does not exist." : error.statusText;
  } else if (error instanceof Error && import.meta.env.DEV) {
    message = error.message;
    stack = error.stack;
  }

  return (
    <main className="container-page flex min-h-screen flex-col justify-center py-24">
      <p className="label">Zakaria Souhar</p>
      <h1 className="mt-4 font-serif text-5xl tracking-tight">{title}</h1>
      <p className="text-muted mt-4 max-w-prose">{message}</p>
      <a className="btn btn-primary mt-8 w-fit" href="/">
        Back to home
      </a>
      {stack ? (
        <pre className="border-line bg-surface mt-12 max-w-full overflow-auto rounded-card border p-4 text-xs">
          {stack}
        </pre>
      ) : null}
    </main>
  );
}
