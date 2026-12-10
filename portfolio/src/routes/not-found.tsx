import { Link, isRouteErrorResponse, useRouteError } from "react-router";

import { SiteShell } from "~/components/layout/site-shell";

export function loader() {
  throw new Response("Not Found", { status: 404 });
}

export function meta() {
  return [{ title: "Page not found — Zakaria Souhar" }];
}

export default function NotFoundRoute() {
  return <NotFoundContent />;
}

export function ErrorBoundary() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : 404;

  return <NotFoundContent status={status} />;
}

function NotFoundContent({ status = 404 }: { status?: number }) {
  return (
    <SiteShell locale="en">
      <div className="container-page flex min-h-[60vh] flex-col justify-center py-20">
        <p className="label">{status}</p>
        <h1 className="mt-4 font-serif text-[clamp(3.5rem,10vw,8rem)] leading-[0.88] tracking-[-0.03em]">
          That page is not here.
        </h1>
        <p className="text-muted mt-6 max-w-xl">
          The link may be old, or the page may still be in preparation. The work and contact pages
          are a good place to continue.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn btn-primary">
            Back to home
          </Link>
          <Link to="/#work" className="btn btn-secondary">
            View selected work
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
